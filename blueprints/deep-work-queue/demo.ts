import { join } from "node:path";
import { loadJson, LogicDatabase, runLion } from "../../src/lib";

export const runDeepWorkQueueDemo = async () => {
  const db = new LogicDatabase();
  const model = loadJson(join(import.meta.dir, "model.lion.json"));
  await runLion(model, db);

  const leafReadyBefore = await runLion<boolean[]>(["find", true, ["ready", "task_12"]], db);
  const unblockedIfSecClosed = await runLion<string[]>(
    [
      "assuming",
      ["fact", ["issue", "sec_review", "closed"]],
      ["find", "?i", ["ready", "?i"]],
    ],
    db
  );
  const staleMemories = await runLion<string[]>(["find", "?m", ["stale_memory", "?m"]], db);

  // Inject a 3-task circular dependency deadlock hypothetically and catch it with graph/cycles
  const cyclesIfDeadlocked = await runLion<string[][]>(
    [
      "assuming",
      [
        "fact",
        ["issue", "api_schema", "open"],
        ["issue", "sdk_gen", "open"],
        ["blocked_by", "task_12", "api_schema"],
        ["blocked_by", "api_schema", "sdk_gen"],
        ["blocked_by", "sdk_gen", "task_12"],
      ],
      ["find", "?cyc", ["graph/cycles", "blocked_by", "?_", "?cyc"]],
    ],
    db
  );

  return {
    cyclesCaught: cyclesIfDeadlocked,
    depth12LeafBlocked: leafReadyBefore.length === 0,
    staleMemories,
    unblockedIfSecReviewCloses: unblockedIfSecClosed.length,
  };
};

if (import.meta.main) {
  const res = await runDeepWorkQueueDemo();
  console.log("=== Deep Agent Work Queue (Depth 12 + Cycles + SHA-256 Memory) ===");
  console.log(JSON.stringify(res, null, 2));
}
