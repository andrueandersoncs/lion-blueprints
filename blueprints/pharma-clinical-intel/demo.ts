import { join } from "node:path";
import { encodeWire, loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

const STUDY_EXCERPT =
  "Phase III cohort (n=410) reported mild adverse events in 12 percent of treated patients.";

export const runPharmaClinicalDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // 1. Write-time verbatim quote + numeric gate blocks 18% misquote
  const quoteGate = await runLion<{ misquoteBlocked: boolean; validAccepted: boolean }>([
    "begin",
    ["define", "q", "reported mild adverse events in 12 percent of treated patients"],
    ["define", "inSrc", ["string/includes", STUDY_EXCERPT, "q"]],
    ["define", "nums", ["string/numbers", "q"]],
    {
      misquoteBlocked: [
        "not",
        ["and", "inSrc", ["array/some?", "nums", ["lambda", ["n"], ["value/equals?", "n", 18]]]],
      ],
      validAccepted: [
        "and",
        "inSrc",
        ["array/some?", "nums", ["lambda", ["n"], ["value/equals?", "n", 12]]],
      ],
    },
  ]);

  // 2. Retracted Phase II preprint excluded; two press summaries collapse onto 1 primary publisher (NEJM)
  const activePublishers = await runLion<string[]>(
    ["find", "?pub", ["active_finding", "NCT-942", "adverse_event_pct", 12, "?pub"]],
    db
  );
  const retractedStillActive = await runLion<string[]>(
    ["find", "?pub", ["active_finding", "NCT-901", "adverse_event_pct", 5, "?pub"]],
    db
  );

  // 3. Exact rational cohort adverse-event rate bounds (events 48..51 out of n 408..412)
  const boundsQuery = [
    "proof/bounds",
    ["number/divide", "?events", "?n"],
    [
      "and",
      ["schema/fits?", "?events", "value/number?"],
      ["schema/fits?", "?n", "value/number?"],
      ["number/greaterThanOrEqualTo", "?events", 48],
      ["number/lessThanOrEqualTo", "?events", 51],
      ["number/greaterThanOrEqualTo", "?n", 408],
      ["number/lessThanOrEqualTo", "?n", 412],
    ],
  ];
  const rawBounds = (await runLion(boundsQuery, db)) as { max: unknown; min: unknown };
  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:pharma-clinical-intel",
    proof: rawBounds,
    query: boundsQuery,
    result: { activePublishers, trial: "NCT-942" },
  });

  return {
    adverseRateBoundsRational: {
      max: encodeWire(rawBounds.max),
      min: encodeWire(rawBounds.min),
    },
    independentPrimaryPublishers: activePublishers,
    misquote18PctBlocked: quoteGate.misquoteBlocked,
    proofVerified: verification.valid && verification.proofValid === true,
    retractedPhase2Excluded: retractedStillActive.length === 0,
    valid12PctAccepted: quoteGate.validAccepted,
  };
};

if (import.meta.main) {
  const res = await runPharmaClinicalDemo();
  console.log("=== Pharma Clinical Intelligence (Vexilumab Phase III) ===");
  console.log(JSON.stringify(res, null, 2));
}
