import { join } from "node:path";
import { encodeWire, loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

export const runCloudCostOptimizerDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // Minimize monthly cloud spend subject to HA (>= 3 nodes), >= 1200 RPS, and >= 64 GB RAM
  const optQuery = [
    "proof/optimize",
    "min",
    [
      "number/add",
      ["number/multiply", 420, "?s"],
      ["number/add", ["number/multiply", 980, "?m"], ["number/multiply", 2100, "?l"]],
    ],
    [
      "and",
      ["schema/fits?", "?s", "value/integer?"],
      ["schema/fits?", "?m", "value/integer?"],
      ["schema/fits?", "?l", "value/integer?"],
      ["number/greaterThanOrEqualTo", "?s", 0],
      ["number/lessThanOrEqualTo", "?s", 12],
      ["number/greaterThanOrEqualTo", "?m", 0],
      ["number/lessThanOrEqualTo", "?m", 10],
      ["number/greaterThanOrEqualTo", "?l", 0],
      ["number/lessThanOrEqualTo", "?l", 8],
      ["number/greaterThanOrEqualTo", ["number/add", "?s", ["number/add", "?m", "?l"]], 3],
      [
        "number/greaterThanOrEqualTo",
        [
          "number/add",
          ["number/multiply", 120, "?s"],
          ["number/add", ["number/multiply", 320, "?m"], ["number/multiply", 750, "?l"]],
        ],
        1200,
      ],
      [
        "number/greaterThanOrEqualTo",
        [
          "number/add",
          ["number/multiply", 8, "?s"],
          ["number/add", ["number/multiply", 24, "?m"], ["number/multiply", 64, "?l"]],
        ],
        64,
      ],
    ],
  ];

  const optRes = (await runLion(optQuery, db)) as {
    optimal: number;
    status: string;
    witness: Record<string, number>;
  };

  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:cloud-cost-optimizer",
    proof: optRes,
    query: optQuery,
    result: { optimalMonthlyUsd: encodeWire(optRes.optimal), witness: encodeWire(optRes.witness) },
  });

  return {
    optimalFleet: encodeWire(optRes.witness),
    optimalMonthlyUsd: encodeWire(optRes.optimal),
    proofVerified: verification.valid && verification.proofValid === true,
    satisfiable: optRes.status === "optimal",
  };
};

if (import.meta.main) {
  const res = await runCloudCostOptimizerDemo();
  console.log("=== SLA-Verified Cloud Cost Optimizer (Kernel-Verified MILP proof/optimize) ===");
  console.log(JSON.stringify(res, null, 2));
}
