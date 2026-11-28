import { join } from "node:path";
import { encodeWire, loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

const SOURCE_10K =
  "Restated FY25 GAAP revenue was $240 million; adjusted revenue was $220 million.";

const validateQuote = async (quote: string, value: number) =>
  runLion<{ quoteInSource: boolean; valueFoundInQuote: boolean }>([
    "begin",
    ["define", "inSrc", ["string/includes", SOURCE_10K, quote]],
    ["define", "nums", ["string/numbers", quote]],
    {
      quoteInSource: "inSrc",
      valueFoundInQuote: ["array/some?", "nums", ["lambda", ["n"], ["value/equals?", "n", value]]],
    },
  ]);

export const runVentureDealOsDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // 1. Write-time quote & number gate catches mistyped $243M
  const badCheck = await validateQuote("Restated FY25 GAAP revenue was $240 million", 243);
  const goodCheck = await validateQuote("Restated FY25 GAAP revenue was $240 million", 240);

  // 2. Epistemic provenance: retire $235M prelim, collapse 2 echoing blogs onto 1 primary publisher
  const activePublishers = await runLion<string[]>(
    ["find", "?pub", ["active_independent_publisher", "gaap_revenue_m", 240, "?pub"]],
    db
  );
  const retiredActive = await runLion<string[]>(
    ["find", "?pub", ["active_independent_publisher", "gaap_revenue_m", 235, "?pub"]],
    db
  );

  // 3. Exact rational gross-margin bounds (rev 240 ± 2, cogs 162 ± 2) + Ed25519 receipt
  const boundsQuery = [
    "proof/bounds",
    ["number/divide", ["number/subtract", "?r", "?c"], "?r"],
    [
      "and",
      ["schema/fits?", "?r", "value/number?"],
      ["schema/fits?", "?c", "value/number?"],
      ["number/greaterThanOrEqualTo", "?r", 238],
      ["number/lessThanOrEqualTo", "?r", 242],
      ["number/greaterThanOrEqualTo", "?c", 160],
      ["number/lessThanOrEqualTo", "?c", 164],
    ],
  ];
  const rawBounds = (await runLion(boundsQuery, db)) as { max: unknown; min: unknown };
  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:venture-deal-os",
    proof: rawBounds,
    query: boundsQuery,
    result: { activePublishers, metric: "gross_margin" },
  });

  return {
    bad243Rejected: !(badCheck.quoteInSource && badCheck.valueFoundInQuote),
    good240Accepted: goodCheck.quoteInSource && goodCheck.valueFoundInQuote,
    independentPublishersFor240M: activePublishers,
    marginBoundsRational: {
      max: encodeWire(rawBounds.max),
      min: encodeWire(rawBounds.min),
    },
    prelim235Retired: retiredActive.length === 0,
    proofVerified: verification.valid && verification.proofValid === true,
  };
};

if (import.meta.main) {
  const res = await runVentureDealOsDemo();
  console.log("=== Venture & M&A Deal OS (Tarnwell FY25 10-K) ===");
  console.log(JSON.stringify(res, null, 2));
}
