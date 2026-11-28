import { join } from "node:path";
import { loadJson, LogicDatabase, runLion } from "../../src/lib";

export const runIncidentSwarmDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  const freshBefore = await runLion<string[]>(["find", "?id", ["fresh_observation", "?id", "?_", "?_"]], db);

  // Agent A previews blast radius before committing a hotfix to services/checkout.ts
  const blastRadius = await runLion<string[]>(
    [
      "begin",
      ["define", "h_checkout_v2", ["string/sha256", "export const timeoutMs = 6000;"]],
      [
        "assuming",
        ["fact", ["artifact", "services/checkout.ts", "h_checkout_v2"]],
        ["find", "?id", ["stale_observation", "?id", "?_", "?_"]],
      ],
    ],
    db
  );

  // Commit the hotfix and query compact surviving state (obs_3 on openapi/orders.yaml remains fresh!)
  const survivingAfterCommit = await runLion<string[]>(
    [
      "begin",
      ["define", "h_checkout_v2", ["string/sha256", "export const timeoutMs = 6000;"]],
      ["fact", ["artifact", "services/checkout.ts", "h_checkout_v2"]],
      ["find", "?id", ["fresh_observation", "?id", "?_", "?_"]],
    ],
    db
  );

  return {
    blastRadiusBeforeEdit: blastRadius.sort(),
    freshBeforeEdit: freshBefore.sort(),
    survivingFreshAfterHotfix: survivingAfterCommit.sort(),
  };
};

if (import.meta.main) {
  const res = await runIncidentSwarmDemo();
  console.log("=== P0 Incident Swarm Memory (SHA-256 Invalidation + Blast Preview) ===");
  console.log(JSON.stringify(res, null, 2));
}
