import { join } from "node:path";
import { encodeWire, loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

export const runSatelliteHardwareDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  const boundsQuery = [
    "proof/bounds",
    ["number/add", "?bus", ["number/add", "?payload", "?battery"]],
    [
      "and",
      ["schema/fits?", "?bus", "value/number?"],
      ["schema/fits?", "?payload", "value/number?"],
      ["schema/fits?", "?battery", "value/number?"],
      ["number/greaterThanOrEqualTo", "?bus", 580],
      ["number/lessThanOrEqualTo", "?bus", 620],
      ["number/greaterThanOrEqualTo", "?payload", 480],
      ["number/lessThanOrEqualTo", "?payload", 520],
      ["number/greaterThanOrEqualTo", "?battery", 370],
      ["number/lessThanOrEqualTo", "?battery", 410],
    ],
  ];

  const rawBounds = (await runLion(boundsQuery, db)) as { max: number; min: number };
  const staleTests = await runLion<string[]>(["find", "?tid", ["stale_test", "?tid"]], db);
  const nominalKg = (600 + 500 + 390) / 10;
  const minKg = Number(encodeWire(rawBounds.min)) / 10;
  const maxKg = Number(encodeWire(rawBounds.max)) / 10;
  const massLimitKg = 150;

  const { envelope, verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:satellite-hardware",
    proof: rawBounds,
    query: boundsQuery,
    result: {
      envelopeCloses: maxKg <= massLimitKg,
      maxKg,
      minKg,
      nominalKg,
      staleTests,
    },
  });

  return {
    envelopeCloses: maxKg <= massLimitKg,
    envelopeId: envelope.payloadHash.slice(0, 16),
    maxKg,
    minKg,
    nominalKg,
    nominalLooksSafe: nominalKg <= massLimitKg,
    proofVerified: verification.valid && verification.proofValid === true,
    staleTests,
  };
};

if (import.meta.main) {
  const res = await runSatelliteHardwareDemo();
  console.log("=== Satellite Hardware Program (150 kg launch limit) ===");
  console.log(JSON.stringify(res, null, 2));
}
