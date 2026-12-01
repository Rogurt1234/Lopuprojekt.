import json

from src import registry
from src.registry import activate


def prepare(tmp_path):
    old = {
        "baselineVersion": "old",
        "horizons": {"1": "old"},
        "decisions": {},
        "warnings": [],
        "metrics": [],
    }
    (tmp_path / "active.json").write_text(json.dumps(old), encoding="utf-8")
    directory = tmp_path / "models/new"
    directory.mkdir(parents=True)
    metrics = [
        {
            "horizon": h,
            "beatsBothBaselines": True,
            "cheapest3hHitRate": 0.2,
            "yesterday": {"cheapest3hHitRate": 0.1},
            "lastWeek": {"cheapest3hHitRate": 0.1},
        }
        for h in range(1, 8)
    ]
    recent = [
        {
            "horizon": h,
            "samples": 700,
            "mae": 1.0,
            "rmse": 2.0,
            "yesterday": {"mae": 2.0, "rmse": 3.0},
            "lastWeek": {"mae": 2.0, "rmse": 3.0},
        }
        for h in range(1, 8)
    ]
    return old, directory, metrics, recent


def test_rejected_window_quality_keeps_the_entire_incumbent_bundle(tmp_path):
    old, directory, metrics, recent = prepare(tmp_path)
    metrics[0]["cheapest3hHitRate"] = 0.05
    (directory / "report.json").write_text(
        json.dumps({"metrics": metrics, "recent30": recent}), encoding="utf-8"
    )
    result = activate(tmp_path, "new")
    assert result["rejectedCandidate"] == "new"
    assert result["baselineVersion"] == "old"
    assert json.loads((tmp_path / "active.json").read_text()) == old


def test_worse_paired_recent_error_rolls_back_without_mutating_active_artifacts(
    tmp_path, monkeypatch
):
    old, directory, metrics, recent = prepare(tmp_path)
    (directory / "report.json").write_text(
        json.dumps({"metrics": metrics, "recent30": recent}), encoding="utf-8"
    )
    monkeypatch.setattr(
        registry,
        "paired_recent_comparison",
        lambda *args: {"comparable": True, "candidateRegressed": True},
    )
    result = activate(tmp_path, "new")
    assert result["rejectionReasons"] == {"1": "AUTO_ROLLBACK_RECENT_REGRESSION"}
    assert json.loads((tmp_path / "active.json").read_text()) == old
