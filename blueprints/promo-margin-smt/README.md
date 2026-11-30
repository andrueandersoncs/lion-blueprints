# Autonomous Promo & Margin Guardrail Blueprint (v0.25 SMT + MILP)

Proves whether stackable partner discounts, promo codes, and credits can ever push net unit revenue below COGS across an unbounded price range — then solves for the exact maximum safe discount cap.

## What this blueprint proves
1. **DPLL(T) SMT exploit finder (`proof/smt`):** catches that stacking 25% partner + 20% promo + `$25` credit sells below `$45` COGS and synthesizes a concrete failing price witness.
2. **Kernel-verified MILP optimization (`proof/optimize`):** proves `30%` is the exact maximum safe discount cap with a tamper-bound Farkas/Chvátal-Gomory certificate.
3. **Closed-loop SMT re-verification + Ed25519 receipt:** proves `UNSAT` (zero below-COGS prices in `[$100, $5000]`) under the `30%` cap.

## Run
```bash
bun run demo:promo-smt
```
