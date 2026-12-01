"""Compare only matching out-of-sample origins before replacing an incumbent."""

from __future__ import annotations

import gzip
import json
import os
from pathlib import Path

import numpy as np

from .evaluation import admission, errors


def _read_backtest(root: Path, version: str) -> dict:
    with gzip.open(
        root / "models" / version / "backtest.json.gz", "rt", encoding="utf-8"
    ) as source:
        return json.load(source)


def paired_recent_comparison(
    root: Path, candidate: str, incumbent: str, horizon: int
) -> dict:
    new, old = _read_backtest(root, candidate), _read_backtest(root, incumbent)
    cutoff = max(new["target"]) - 30 * 86400
    previous = {
        (origin, target, int(h)): i
        for i, (origin, target, h) in enumerate(
            zip(old["origin"], old["target"], old["horizon"], strict=True)
        )
        if int(h) == horizon and target >= cutoff
    }
    pairs = [
        (i, previous[(origin, target, int(h))])
        for i, (origin, target, h) in enumerate(
            zip(new["origin"], new["target"], new["horizon"], strict=True)
        )
        if (origin, target, int(h)) in previous
    ]
    if len(pairs) < 20 * 24:
        return {"comparable": False, "reason": "INSUFFICIENT_PAIRED_RECENT_ORIGINS"}
    ni, oi = np.array(pairs).T
    actual = np.array(new["y"])[ni]
    candidate_error = errors(actual, np.array(new["p50"])[ni])
    old_error = errors(actual, np.array(old["p50"])[oi])
    b1 = errors(actual, np.array(new["yesterday"])[ni])
    b7 = errors(actual, np.array(new["week"])[ni])
    return {
        "comparable": True,
        "samples": len(pairs),
        "candidate": candidate_error,
        "incumbent": old_error,
        "candidateRegressed": any(
            candidate_error[key] > old_error[key] + 1e-10 for key in ("mae", "rmse")
        ),
        "incumbentBeatsBaselines": all(
            old_error[key] < min(b1[key], b7[key]) for key in ("mae", "rmse")
        ),
    }


def activate(root: Path, version: str) -> dict:
    report = json.loads(
        (root / "models" / version / "report.json").read_text(encoding="utf-8")
    )
    old = (
        json.loads((root / "active.json").read_text(encoding="utf-8"))
        if (root / "active.json").exists()
        else {"horizons": {}}
    )
    selected, decisions = {}, {}
    allowed, reasons = admission(report["metrics"], report["recent30"])
    # Keep one coherent evaluated bundle if any currently qualified horizon regresses.
    # This avoids mixing accuracy periods from different retained model versions.
    rollback = {}
    for key, incumbent in old["horizons"].items():
        if incumbent == version:
            continue
        if int(key) not in allowed:
            rollback[key] = reasons.get(key, "NOT_QUALIFIED")
            continue
        comparison = paired_recent_comparison(root, version, incumbent, int(key))
        if not comparison["comparable"]:
            rollback[key] = comparison["reason"]
        elif comparison["candidateRegressed"]:
            rollback[key] = "AUTO_ROLLBACK_RECENT_REGRESSION"
    if rollback:
        return {**old, "rejectedCandidate": version, "rejectionReasons": rollback}
    for h in range(1, 8):
        key = str(h)
        incumbent = old["horizons"].get(key)
        if h not in allowed:
            decisions[key] = reasons.get(key, "NOT_QUALIFIED")
            # A fresh failed benchmark falls back to the validated baseline.
            continue
        selected[key] = version
        decisions[key] = "QUALIFIED"
    from .deployment_report import deployed_metrics

    choices = {
        str(row["horizon"]): "yesterday"
        if (row["yesterday"]["mae"], row["yesterday"]["rmse"])
        < (row["lastWeek"]["mae"], row["lastWeek"]["rmse"])
        else "week"
        for row in report["metrics"]
    }
    metrics, baseline_calibration = deployed_metrics(root, version, selected, choices)
    warnings = list(report["warnings"])
    if any(
        row["coverageP10P90"] is not None and row["coverageP10P90"] < 0.75
        for row in metrics
    ):
        warnings.append("P10_P90_UNDERCOVERAGE")
    result = {
        "baselineVersion": version,
        "horizons": selected,
        "decisions": decisions,
        "warnings": list(dict.fromkeys(warnings)),
        "metrics": metrics,
        "baselineChoice": choices,
        "baselineCalibration": baseline_calibration,
    }
    temporary = root / "active.tmp.json"
    temporary.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    os.replace(temporary, root / "active.json")
    return result
