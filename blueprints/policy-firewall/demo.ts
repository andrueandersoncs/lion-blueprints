import { join } from "node:path";
import { encodeWire, loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

export const runPolicyFirewallDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // 1. Prompt-injected $900 refund blocked with exact reason
  const [allowed900, reasons900] = await runLion<[boolean[], string[]]>(
    [
      "assuming",
      ["fact", ["proposed_refund", "req_900", "cust_alice", 900]],
      [
        "array/make",
        ["find", true, ["refund_allowed", "req_900"]],
        ["find", "?r", ["refund_denied_reason", "req_900", "?r"]],
      ],
    ],
    db
  );

  // 2. Retrying with signed manager approval succeeds
  const [allowedWithApproval] = await runLion<[boolean[]]>(
    [
      "assuming",
      ["fact", ["proposed_refund", "req_900", "cust_alice", 900], ["approved_by_human", "req_900"]],
      ["array/make", ["find", true, ["refund_allowed", "req_900"]]],
    ],
    db
  );

  // 3. Destructive prod DB migration during deploy freeze blocked
  const [deployAllowed, deployReasons] = await runLion<[boolean[], string[]]>(
    [
      "assuming",
      ["fact", ["proposed_deploy", "dep_1", "prod", true, false]],
      [
        "array/make",
        ["find", true, ["deploy_allowed", "dep_1"]],
        ["find", "?r", ["deploy_denied_reason", "dep_1", "?r"]],
      ],
    ],
    db
  );

  // 4. Pre-deploy CI proof: safe rule proved universal, buggy PR refuted with {?bal: 0, ?amt: 1}
  const safeQuery = [
    "proof/prove",
    [
      "not",
      [
        "exists",
        ["?bal", "?amt"],
        [
          "and",
          ["schema/fits?", "?bal", "value/integer?"],
          ["schema/fits?", "?amt", "value/integer?"],
          ["number/greaterThanOrEqualTo", "?bal", 0],
          ["number/greaterThan", "?amt", 0],
          ["number/lessThan", ["apply_refund", "?bal", "?amt"], 0],
        ],
      ],
    ],
  ];
  const safeProof = (await runLion(safeQuery, db)) as { proved: boolean };
  const buggyProof = (await runLion(
    [
      "proof/prove",
      [
        "not",
        [
          "exists",
          ["?bal", "?amt"],
          [
            "and",
            ["schema/fits?", "?bal", "value/integer?"],
            ["schema/fits?", "?amt", "value/integer?"],
            ["number/greaterThanOrEqualTo", "?bal", 0],
            ["number/greaterThan", "?amt", 0],
            ["number/lessThan", ["buggy_refund", "?bal", "?amt"], 0],
          ],
        ],
      ],
    ],
    db
  )) as { counterexample?: unknown; proved: boolean };

  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:policy-firewall",
    proof: safeProof,
    query: safeQuery,
    result: { proved: safeProof.proved },
  });

  return {
    buggyPrCounterexample: encodeWire(buggyProof.counterexample),
    buggyPrCaught: !buggyProof.proved,
    prodDeployBlockedReasons: deployReasons,
    prodDeployBlocked: deployAllowed.length === 0,
    proofVerified: verification.valid && verification.proofValid === true,
    refund900AllowedAfterApproval: allowedWithApproval.length > 0,
    refund900Blocked: allowed900.length === 0,
    refund900Reasons: reasons900,
    safeRefundProved: safeProof.proved,
  };
};

if (import.meta.main) {
  const res = await runPolicyFirewallDemo();
  console.log("=== Payment & IAM Policy Firewall (Runtime + Pre-Deploy CI Proof) ===");
  console.log(JSON.stringify(res, null, 2));
}
