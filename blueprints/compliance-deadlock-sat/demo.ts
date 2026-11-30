import { join } from "node:path";
import { loadJson, LogicDatabase, runLion, signAndVerify } from "../../src/lib";

export const runComplianceDeadlockSatDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  // 1. Datalog flags active regulatory violations across GDPR, HIPAA, and EU AI Act
  const violations = await runLion<Array<{ id: string; law: string }>>(
    ["find", { id: "?id", law: "?law" }, ["violation", "?id", "?law", "?_f"]],
    db
  );

  // 2. 1-UIP CDCL SAT solver catches a multi-jurisdiction Catch-22 deadlock with a RUP UNSAT proof:
  //    EU PII must stay in EU AND must use a US-only vendor AND US-only vendors cannot store in EU
  const deadlockQuery = [
    "proof/sat",
    [
      "quote",
      [
        "and",
        "eu_pii",
        ["implies", "eu_pii", "store_in_eu"],
        ["implies", "eu_pii", "us_only_vendor"],
        ["implies", "us_only_vendor", ["not", "store_in_eu"]],
      ],
    ],
  ];
  const satDeadlock = (await runLion(deadlockQuery, db)) as {
    proof?: unknown;
    satisfiable: boolean;
  };
  const rupValid = await runLion<boolean>(
    ["proof/valid?", ["quote", satDeadlock]],
    db
  );

  // 3. Resolving the US-only vendor mandate makes the policy set satisfiable
  const satResolved = await runLion<{ model?: Record<string, boolean>; satisfiable: boolean }>(
    [
      "proof/sat",
      [
        "quote",
        [
          "and",
          "eu_pii",
          ["implies", "eu_pii", "store_in_eu"],
          ["implies", "us_only_vendor", ["not", "store_in_eu"]],
        ],
      ],
    ],
    db
  );

  const { verification } = await signAndVerify({
    database: db,
    issuer: "lion-blueprint:compliance-deadlock-sat",
    proof: satDeadlock,
    query: deadlockQuery,
    result: { catch22DeadlockProved: !satDeadlock.satisfiable, violationsCount: violations.length },
  });

  return {
    catch22DeadlockProved: !satDeadlock.satisfiable,
    proofVerified: verification.valid && verification.proofValid === true,
    resolvedModel: satResolved.model,
    resolvedSatisfiable: satResolved.satisfiable,
    rupCertificateValid: rupValid,
    violationsCount: violations.length,
  };
};

if (import.meta.main) {
  const res = await runComplianceDeadlockSatDemo();
  console.log("=== Multi-Jurisdiction Compliance Deadlock Prover (Datalog + CDCL SAT RUP) ===");
  console.log(JSON.stringify(res, null, 2));
}
