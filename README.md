# Zombie Law Accumulation Clock

**Question:** If a parliament passes 30 new laws a year and repeals only 2% of old ones, how huge does the rulebook grow?

> Applies Little’s Law / exponential decay steady state N* = λ / μ showing how minuscule repeal rates turn legislatures into infinite ratchets.

Part of the open-calculation Tier 3 series (`#337`, `Taboo civic, legal & death math`). Parent scaffold: `Setu`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/sunset-clause-zombie-law-half-life/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Treats all statutes equally regardless of page count or regulatory complexity.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
