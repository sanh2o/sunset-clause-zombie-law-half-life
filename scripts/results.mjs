import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { steadyStateLaws, lawHalfLife } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.rates.map(r=>({ ...r, nStar: steadyStateLaws(data.lambda_yr, r.mu), hl: lawHalfLife(r.mu) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['regime,mu_pct,steady_state_laws,half_life_yrs', ...rows.map(r=>`${r.id},${(r.mu*100).toFixed(1)},${r.nStar.toFixed(0)},${r.hl.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Zombie Law Accumulation Clock', '',
  `Passing **30 laws/year** with a **0.5% repeal rate** equilibrates at **${rows[0].nStar.toFixed(0)} active statutes** (half-life **${rows[0].hl.toFixed(0)} years**). A **10-year sunset clause (10%/yr)** holds the exact same legislative output at **${rows[4].nStar.toFixed(0)} statutes**.`, '',
  '## What This Calculation Cannot Say',
  '- Bulk Repealing Acts (such as India’s post-2014 cleanup of obsolete Acts) create step-downs instead of smooth exponential decay.',
  '- Active statute count measures volume, not legal clarity or enforcement burden.', ''
].join('\n'));
console.log('Wrote zombie law results');
