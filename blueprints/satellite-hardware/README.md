# Satellite Hardware Program Blueprint

Tracks subsystem mass budgets, manufacturing tolerances, and spec-hashed test runs for a 150 kg launch limit.

## Why passive graph DBs miss this
- A static `F64` sum reads `60 + 50 + 39 = 149 kg` (`<= 150 kg`) and reports **SAFE**.
- Lion's `proof/bounds` solver proves the worst-case tolerance corner reaches **`155 kg > 150 kg`**.
- Editing `thermal_spec` from `max_70C` to `max_65C` changes its `string/sha256` hash, immediately flipping `thermal_vib_01` to `stale_test`.
- Emits an Ed25519-signed `ProofEnvelope` whose proof certificate verifies offline in the trusted kernel.

## Run
```bash
bun run demo:hardware
```
