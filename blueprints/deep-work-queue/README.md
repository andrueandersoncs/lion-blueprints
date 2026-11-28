# Deep Agent Work Queue Blueprint

Dependency-aware multi-agent task queue with **no hop depth cap**, automatic circular deadlock detection, hypothetical unblock previews, and SHA-256-pinned agent memory.

## Why bounded-hop graph queries break
- Bounded-hop queries (like `childOf{1,8}`) silently drop ancestor blockers past 8 levels.
- Lion uses **2 recursive Datalog rules** to propagate `open_ancestor` across arbitrary depth (`task_12` blocked by `sec_review` 12 hops up).
- `assuming` previews the exact **13 tasks** that unblock if `sec_review` closes.
- `graph/cycles` pinpoints circular deadlocks (`api_schema → sdk_gen → task_12 → api_schema`).
- `string/sha256` expires `mem_timeout` the instant `services/checkout.ts` changes.

## Run
```bash
bun run demo:work-queue
```
