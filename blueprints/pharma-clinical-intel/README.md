# Pharma Clinical Intelligence Blueprint

Tracks compounds, trials, retractions, and press relays — rejecting misquoted adverse-event figures before save and proving exact cohort bounds.

## What this blueprint enforces
1. **Write-time percentage verification:** blocks an agent claiming `18%` against a `12%` Phase III PDF excerpt.
2. **Automatic retraction & echo-chamber rules:** excludes the retracted Phase II preprint (`NCT-901`) and collapses two relayed press summaries onto one primary publisher (`NEJM`).
3. **Exact rational cohort bounds + Ed25519 receipt:** proves adverse-event rate bounds (`48/412` to `51/408`) with an offline-verifiable signature.

## Run
```bash
bun run demo:pharma
```
