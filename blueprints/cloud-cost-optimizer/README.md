# SLA-Verified Cloud Cost Optimizer Blueprint (v0.25 MILP `proof/optimize`)

Solves for the provably cheapest cloud fleet mix (`small`/`medium`/`large` nodes) meeting High-Availability (`>= 3` nodes), `>= 1,200 RPS`, and `>= 64 GB RAM`, sealed with a tamper-bound duality certificate verified by `proof/valid?` and Ed25519.

## Run
```bash
bun run demo:cloud-cost
```
