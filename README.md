# Lion Blueprints

Six ready-to-run, MIT-licensed agent blueprints powered by [`@lionlang/core@0.19.0`](https://www.npmjs.com/package/@lionlang/core) — one JSON-native language for relational rules, recursive Datalog, exact rational math, formal proofs, SHA-256 staleness tracking, and offline Ed25519 receipts.

- **Interactive browser playground:** https://andrueandersoncs.github.io/lion-platforms/blueprints.html
- **Live Sonnet 5.5 + Static Graph benchmarks (125 cases):** https://andrueandersoncs.github.io/lion-platforms/benchmarks.html
- **Offline Ed25519 receipt verifier:** https://andrueandersoncs.github.io/lion-platforms/verify.html
- **Open-source language docs:** https://lionlang.dev

---

## Quickstart (30 seconds)

```bash
git clone https://github.com/andrueandersoncs/lion-blueprints.git
cd lion-blueprints
bun install
bun run demo:all
bun test
```

## The 6 Blueprints

| Blueprint | Folder | What It Proves / Enforces | Command |
|---|---|---|---|
| **Satellite Hardware Program** | [`blueprints/satellite-hardware`](blueprints/satellite-hardware) | Exact `proof/bounds` catches `155 kg` worst-case mass overrun when float sums read `149 kg`, expires stale test runs via SHA-256, and signs an Ed25519 certificate (`12/12` vs `3/12` static graph). | `bun run demo:hardware` |
| **Deep Agent Work Queue** | [`blueprints/deep-work-queue`](blueprints/deep-work-queue) | Unlimited-depth recursive blockers (depth 12+, no 8-hop limit), `graph/cycles` deadlock alerts, `assuming` unblock preview, and SHA-256-pinned agent memory (`391×` faster than Sonnet 5.5). | `bun run demo:work-queue` |
| **Venture & M&A Deal OS** | [`blueprints/venture-deal-os`](blueprints/venture-deal-os) | Write-time verbatim quote + numeric gate (blocks `$243M` mistyped for `$240M`), `supersedes` restatement retirement, `relays` echo-chamber collapse, and exact rational margin bounds (`31.09%–33.88%`). | `bun run demo:deal-os` |
| **Pharma Clinical Intelligence** | [`blueprints/pharma-clinical-intel`](blueprints/pharma-clinical-intel) | Blocks misquoted adverse-event rates (`18%` vs `12%`), retires retracted trials automatically, collapses secondary press summaries onto primary trials, and proves cohort intervals. | `bun run demo:pharma` |
| **Payment & IAM Policy Firewall** | [`blueprints/policy-firewall`](blueprints/policy-firewall) | 7 ms `assuming` dry-runs across Stripe refunds, prod DB freezes, and IAM escalations; structured denial reasons for auto-retry; pre-deploy `proof/prove` catching buggy PRs (`bal=0, amt=1`). | `bun run demo:policy-firewall` |
| **P0 Incident Swarm Memory** | [`blueprints/incident-swarm-memory`](blueprints/incident-swarm-memory) | Pins multi-agent observations to `string/sha256` file digests, previews exact edit blast radius with `assuming`, and serializes compact active state (`−43.5%` live Sonnet spend). | `bun run demo:incident-swarm` |

## Open-Source Core vs. Managed Lion Cloud

Every blueprint in this repo runs 100% locally with MIT `@lionlang/core`. When you want hosted HTTP/MCP endpoints, Policy Hub / Analyst Workbench / Swarm Replay UIs, GitHub Actions, and managed Ed25519 signing keys, see [Lion Cloud](https://andrueandersoncs.github.io/lion-platforms/).
