"""Report the strategy actually deployed, including prior-calibrated fallback bands."""
from __future__ import annotations

import gzip
import json
from datetime import datetime
from pathlib import Path

import numpy as np

from .features import load_prices
from .training import sample_cache,training_masks,baseline_calibration
from .model import bands
from .evaluation import horizon_metrics,admission


def deployed_metrics(root:Path,version:str,horizon_versions:dict[str,str])->list[dict]:
    directory=root/"models"/version
    report=json.loads((directory/"report.json").read_text(encoding="utf-8"))
    with gzip.open(directory/"backtest.json.gz","rt",encoding="utf-8") as source:
        rows={key:np.array(value) for key,value in json.load(source).items()}
    original=report["metrics"]
    allowed,_=admission(original,report["recent30"])
    fallback=set(range(1,8))-{int(key) for key in horizon_versions}
    if fallback:
        samples=sample_cache(load_prices(root/"datasets"/(report["datasetId"]+".jsonl")),root)
        for fold in report["folds"]:
            cutoff=datetime.fromisoformat(fold["originFrom"]);end=datetime.fromisoformat(fold["originTo"])
            _,calibration_mask=training_masks(samples,cutoff)
            calibration,_=baseline_calibration(samples,calibration_mask)
            mask=(rows["origin"]>=cutoff.timestamp())&(rows["origin"]<end.timestamp())&np.isin(rows["horizon"],list(fallback))
            if not np.any(mask):
                continue
            limits=bands(rows["baselineP50"][mask],rows["horizon"][mask],np.zeros(np.count_nonzero(mask),dtype=int),calibration)
            rows["p10"][mask]=limits[:,0];rows["p50"][mask]=limits[:,1];rows["p90"][mask]=limits[:,2]
    metrics=horizon_metrics(rows)
    for row in metrics:
        key=str(row["horizon"])
        if key in horizon_versions and horizon_versions[key]!=version:
            old=json.loads((root/"models"/horizon_versions[key]/"report.json").read_text(encoding="utf-8"))
            row.update(next(item for item in old["metrics"] if item["horizon"]==row["horizon"]))
        row["beatsBothBaselines"]=row["horizon"] in allowed
        row["deployedEngine"]="baseline" if row["horizon"] in fallback else "lightgbm"
    return metrics
