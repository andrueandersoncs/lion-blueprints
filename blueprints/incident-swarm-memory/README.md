# P0 Incident Swarm Memory Blueprint

Shared symbolic memory for multi-agent coding and SRE swarms — pinning every finding to a file's SHA-256 fingerprint so edits immediately expire only the affected teammate clues.

## What this blueprint enforces
1. **Pre-edit blast-radius preview (`assuming`):** before Agent A merges `timeoutMs = 6000` in `services/checkout.ts`, Lion predicts the exact teammate clues that will expire (`obs_1`, `obs_2`).
2. **Surgical invalidation:** once the hotfix commits, `obs_1` and `obs_2` flip stale immediately while unrelated findings (`obs_3` on `openapi/orders.yaml`) remain fresh.

## Run
```bash
bun run demo:incident-swarm
```
