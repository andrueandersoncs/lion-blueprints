# Treasury & Double-Entry Conservation Blueprint (v0.25 Invariant + Arrays SMT + BMC)

Proves double-entry money conservation across unbounded ledger transitions (`proof/invariant`), exact rational splits (`100/3 × 3 === 100`), McCarthy array frame isolation (`store`/`select`), and catches a one-sided credit bug via bounded model checking (`proof/bmc`).

## Run
```bash
bun run demo:treasury
```
