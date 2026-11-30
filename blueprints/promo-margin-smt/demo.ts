import { join } from "node:path";
import { encodeWire, loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

export const runPromoMarginSmtDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // 1. Unbounded DPLL(T) SMT check: 25% partner + 20% promo stacked (45% off) + $25 credit vs $45 COGS
  //    Does ANY list price in [$100, $5000] sell below $45 COGS?
  const smtLoophole = await runLion<{ model?: Record<string, unknown>; satisfiable: boolean }>(
    [
      "proof/smt",
      [
        "quote",
        [
          "and",
          [">=", "price", 100],
          ["<=", "price", 5000],
          ["=", "net100", ["-", ["*", 55, "price"], 2500]],
          ["<", "net100", 4500],
        ],
      ],
    ],
    db
  );

  // 2. Kernel-verified MILP proof/optimize: find the maximum safe integer discount % cap
  //    so even the $100 Starter tier minus $25 credit stays >= $45 COGS!
  const optQuery = [
    "proof/optimize",
    "max",
    "?d",
    [
      "and",
      ["schema/fits?", "?d", "value/integer?"],
      ["number/greaterThanOrEqualTo", "?d", 0],
      ["number/lessThanOrEqualTo", "?d", 100],
      [
        "number/greaterThanOrEqualTo",
        ["number/subtract", ["number/subtract", 100, "?d"], 25],
        45,
      ],
    ],
  ];
  const optRes = (await runLion(optQuery, db)) as {
    optimal: number;
    satisfiable: boolean;
    witness: Record<string, unknown>;
  };

  // 3. Re-check SMT under the proved 30% cap (keep 70%): UNSAT across all prices in [$100, $5000]
  const smtSafe = await runLion<{ satisfiable: boolean }>(
    [
      "proof/smt",
      [
        "quote",
        [
          "and",
          [">=", "price", 100],
          ["<=", "price", 5000],
          ["=", "net100", ["-", ["*", 70, "price"], 2500]],
          ["<", "net100", 4500],
        ],
      ],
    ],
    db
  );

  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:promo-margin-smt",
    proof: optRes,
    query: optQuery,
    result: { maxSafeDiscountPct: encodeWire(optRes.optimal) },
  });

  return {
    loopholeFoundWhenStacked: smtLoophole.satisfiable,
    loopholeWitness: encodeWire(smtLoophole.model),
    maxSafeDiscountPct: encodeWire(optRes.optimal),
    proofVerified: verification.valid && verification.proofValid === true,
    safeUnderOptimalCap: !smtSafe.satisfiable,
  };
};

if (import.meta.main) {
  const res = await runPromoMarginSmtDemo();
  console.log("=== Autonomous Promo & Margin Guardrail (DPLL(T) SMT + MILP proof/optimize) ===");
  console.log(JSON.stringify(res, null, 2));
}
