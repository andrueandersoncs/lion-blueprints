# Payment & IAM Policy Firewall Blueprint

Deterministic runtime policy enforcement + pre-deploy formal CI safety proofs across Stripe payouts and production DB deploys.

## What this blueprint enforces
1. **Runtime dry-run (`assuming`):** blocks a prompt-injected `$900` refund (`needs_human_approval`), succeeds automatically once a signed approval fact arrives, and blocks destructive DB migrations during a prod deploy freeze (`prod_freeze_active`, `destructive_migration_needs_cab`).
2. **Pre-deploy CI proof (`proof/prove`):** proves `apply_refund` never overdrafts across all integers, and catches a buggy PR with counterexample `{"?bal": 0, "?amt": 1}`.
3. **Signed Ed25519 receipt:** every check and CI proof verifies offline in the trusted kernel.

## Run
```bash
bun run demo:policy-firewall
```
