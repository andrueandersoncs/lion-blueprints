# Lion Blueprints

Ten ready-to-run, MIT-licensed agent blueprints powered by [`@lionlang/core@0.25.0`](https://www.npmjs.com/package/@lionlang/core) — one JSON-native language for relational rules, recursive Datalog, DPLL(T) SMT, CDCL SAT, kernel-verified MILP optimization, TLA+ invariants/BMC, SHA-256 memory sync, and offline Ed25519 receipts.

- **Interactive browser playground & 14 public HTML artifacts:** https://lionlang.dev/playground.html
- **Lion Cloud blueprints & demos:** https://andrueandersoncs.github.io/lion-platforms/blueprints.html
- **Live Sonnet 5.5 + Static Graph benchmarks (125 cases):** https://andrueandersoncs.github.io/lion-platforms/benchmarks.html
- **Offline Ed25519 receipt verifier:** https://andrueandersoncs.github.io/lion-platforms/verify.html

---

## Quickstart (30 seconds)

```bash
git clone https://github.com/andrueandersoncs/lion-blueprints.git
cd lion-blueprints
bun install
bun run demo:all
bun test
```

## The 10 Blueprints

| Blueprint | Folder | What It Proves / Enforces | Command |
|---|---|---|---|
| **Autonomous Promo & Margin Guardrail** *(v0.25)* | [`blueprints/promo-margin-smt`](blueprints/promo-margin-smt) | Unbounded DPLL(T) `proof/smt` catches stackable discount loopholes below COGS; kernel-verified MILP `proof/optimize` proves `30%` max safe cap. | `bun run demo:promo-smt` |
| **Multi-Jurisdiction Compliance Prover** *(v0.25)* | [`blueprints/compliance-deadlock-sat`](blueprints/compliance-deadlock-sat) | Audits GDPR/HIPAA/EU AI Act pipelines via Datalog + proves impossible Catch-22 policy deadlocks via 1-UIP CDCL `proof/sat` RUP certificates. | `bun run demo:compliance-sat` |
| **Treasury Double-Entry Conservation** *(v0.25)* | [`blueprints/treasury-conservation`](blueprints/treasury-conservation) | Exact rationals (`100/3 × 3 === 100`), unbounded `proof/invariant`, McCarthy array frame isolation (`store`/`select`), and `proof/bmc` fault detection. | `bun run demo:treasury` |
| **SLA-Verified Cloud Cost Optimizer** *(v0.25)* | [`blueprints/cloud-cost-optimizer`](blueprints/cloud-cost-optimizer) | Kernel-verified MILP `proof/optimize` finds the provably cheapest HA fleet meeting RPS and RAM SLAs with tamper-bound duality proof. | `bun run demo:cloud-cost` |
| **Satellite Hardware Program** | [`blueprints/satellite-hardware`](blueprints/satellite-hardware) | Exact `proof/bounds` catches `155 kg` worst-case mass overrun when float sums read `149 kg`, expires stale test runs via SHA-256, and signs an Ed25519 certificate. | `bun run demo:hardware` |
| **Deep Agent Work Queue** | [`blueprints/deep-work-queue`](blueprints/deep-work-queue) | Unlimited-depth recursive blockers (depth 12+, no 8-hop limit), `graph/cycles` deadlock alerts, `assuming` unblock preview, and SHA-256-pinned agent memory. | `bun run demo:work-queue` |
| **Venture & M&A Deal OS** | [`blueprints/venture-deal-os`](blueprints/venture-deal-os) | Write-time verbatim quote + numeric gate (blocks `$243M` mistyped for `$240M`), `supersedes` restatement retirement, `relays` collapse, and exact margin bounds. | `bun run demo:deal-os` |
| **Pharma Clinical Intelligence** | [`blueprints/pharma-clinical-intel`](blueprints/pharma-clinical-intel) | Blocks misquoted adverse-event rates (`18%` vs `12%`), retires retracted trials automatically, collapses press summaries, and proves cohort intervals. | `bun run demo:pharma` |
| **Payment & IAM Policy Firewall** | [`blueprints/policy-firewall`](blueprints/policy-firewall) | 7 ms `assuming` dry-runs across Stripe refunds and prod DB freezes; structured denial reasons; pre-deploy `proof/prove` catching buggy PRs (`bal=0, amt=1`). | `bun run demo:policy-firewall` |
| **P0 Incident Swarm Memory** | [`blueprints/incident-swarm-memory`](blueprints/incident-swarm-memory) | Pins multi-agent observations to `string/sha256` file digests, previews exact edit blast radius with `assuming`, and serializes compact active state. | `bun run demo:incident-swarm` |

## Open-Source Core vs. Managed Lion Cloud

Every blueprint runs 100% locally with MIT `@lionlang/core@0.25.0`. For hosted multi-tenant HTTP/MCP endpoints, Policy Hub / Analyst Workbench / Swarm Replay UIs, GitHub Actions, and managed Ed25519 signing keys, see [Lion Cloud](https://andrueandersoncs.github.io/lion-platforms/).
