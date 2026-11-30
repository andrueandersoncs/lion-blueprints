import { join } from "node:path";
import { loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

export const runTreasuryConservationDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // 1. Exact rational split: 100/3 + 100/3 + 100/3 === 100 (zero float penny drift!)
  const exactThirdSumOk = await runLion<boolean>(
    [
      "begin",
      ["define", "t", ["number/divide", 100, 3]],
      ["=", ["number/add", ["number/add", "t", "t"], "t"], 100],
    ],
    db
  );

  // 2. Unbounded inductive invariant (proof/invariant): checking + escrow === supply forever
  const invQuery = [
    "proof/invariant",
    {
      init: [
        "lambda",
        ["s"],
        [
          "and",
          ["=", ["object/get", "s", "checking"], 1000],
          ["=", ["object/get", "s", "escrow"], 0],
          ["=", ["object/get", "s", "supply"], 1000],
        ],
      ],
      invariant: [
        "lambda",
        ["s"],
        [
          "=",
          ["number/add", ["object/get", "s", "checking"], ["object/get", "s", "escrow"]],
          ["object/get", "s", "supply"],
        ],
      ],
      next: [
        "lambda",
        ["s", "s2"],
        [
          "or",
          [
            "and",
            ["=", ["object/get", "s2", "checking"], ["number/subtract", ["object/get", "s", "checking"], 500]],
            ["=", ["object/get", "s2", "escrow"], ["number/add", ["object/get", "s", "escrow"], 500]],
            ["=", ["object/get", "s2", "supply"], ["object/get", "s", "supply"]],
          ],
          [
            "and",
            ["=", ["object/get", "s2", "checking"], ["number/add", ["object/get", "s", "checking"], 500]],
            ["=", ["object/get", "s2", "escrow"], ["number/subtract", ["object/get", "s", "escrow"], 500]],
            ["=", ["object/get", "s2", "supply"], ["object/get", "s", "supply"]],
          ],
        ],
      ],
      vars: {
        checking: "value/integer?",
        escrow: "value/integer?",
        supply: "value/integer?",
      },
    },
  ];
  const invRes = (await runLion(invQuery, db)) as { proved: boolean };

  // 3. QF_AUFLIA array frame isolation via proof/smt (updating payer never mutates bystander!)
  const arrayFrame = await runLion<{ satisfiable: boolean }>(
    [
      "proof/smt",
      [
        "quote",
        [
          "and",
          ["!=", "bystander", "payer"],
          ["=", "ledger2", ["store", "ledger1", "payer", ["+", ["select", "ledger1", "payer"], 500]]],
          ["!=", ["select", "ledger2", "bystander"], ["select", "ledger1", "bystander"]],
        ],
      ],
    ],
    db
  );

  // 4. Fault injection via proof/bmc: catches a one-sided credit bug creating money out of thin air
  const buggyBmc = await runLion<{ depth?: number; proved: boolean; trace?: unknown[] }>(
    [
      "proof/bmc",
      {
        depth: 2,
        init: [
          "lambda",
          ["s"],
          [
            "and",
            ["=", ["object/get", "s", "checking"], 1000],
            ["=", ["object/get", "s", "escrow"], 0],
            ["=", ["object/get", "s", "supply"], 1000],
          ],
        ],
        property: [
          "lambda",
          ["s"],
          [
            "=",
            ["number/add", ["object/get", "s", "checking"], ["object/get", "s", "escrow"]],
            ["object/get", "s", "supply"],
          ],
        ],
        next: [
          "lambda",
          ["s", "s2"],
          [
            "and",
            ["=", ["object/get", "s2", "checking"], ["number/add", ["object/get", "s", "checking"], 500]],
            ["=", ["object/get", "s2", "escrow"], ["object/get", "s", "escrow"]],
            ["=", ["object/get", "s2", "supply"], ["object/get", "s", "supply"]],
          ],
        ],
        vars: {
          checking: "value/integer?",
          escrow: "value/integer?",
          supply: "value/integer?",
        },
      },
    ],
    db
  );

  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:treasury-conservation",
    proof: invRes,
    query: invQuery,
    result: { conservationProved: invRes.proved },
  });

  return {
    bystanderFrameIsolated: !arrayFrame.satisfiable,
    conservationProved: invRes.proved,
    exactRationalThirdSumOk: exactThirdSumOk,
    faultyMintBugCaughtByBmc: !buggyBmc.proved,
    faultyMintTrace: buggyBmc.trace,
    proofVerified: verification.valid && verification.proofValid === true,
  };
};

if (import.meta.main) {
  const res = await runTreasuryConservationDemo();
  console.log("=== Treasury & Double-Entry Conservation (proof/invariant + Arrays SMT + BMC) ===");
  console.log(JSON.stringify(res, null, 2));
}
