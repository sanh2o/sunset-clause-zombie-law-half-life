#!/usr/bin/env python3
"""Generate web/data/study.json for sunset-clause-zombie-law-half-life."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "zombie-law-v1",
  "lambda_yr": 30,
  "rates": [
    {
      "id": "r_05",
      "label": "0.5% repeal (no sunset)",
      "mu": 0.005
    },
    {
      "id": "r_10",
      "label": "1.0% repeal (rare cleanups)",
      "mu": 0.01
    },
    {
      "id": "r_20",
      "label": "2.0% repeal (periodic review)",
      "mu": 0.02
    },
    {
      "id": "r_50",
      "label": "5.0% repeal (20-yr avg life)",
      "mu": 0.05
    },
    {
      "id": "r_100",
      "label": "10.0% repeal (10-yr sunset)",
      "mu": 0.1
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
