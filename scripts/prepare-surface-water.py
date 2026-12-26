"""Extract registered surfaces from the JRC version 1.5 tile 30E_40N.

Run with Rasterio, NumPy, and Pillow. The input directory contains the three
GeoTIFFs listed in the atlas source note. This script does not fetch data.
"""
import argparse
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image
import rasterio
from rasterio.windows import from_bounds

ROOT = Path(__file__).resolve().parent.parent
REGION = (36.00, 33.20, 36.72, 33.74)
WINDOWS = {
    "region": REGION,
    "damascus": (36.25, 33.48, 36.36, 33.56),
    "utaybah-lake": (36.59, 33.48, 36.68, 33.57),
    "hijaneh-lake": (36.56, 33.25, 36.65, 33.34),
}
HASHES = {
    "occurrence": "31232668b069085beff26f1982ff802a02b763e3abebec364fe6da83af8dbbb2",
    "seasonality": "b66f1b5ff2b90fc14e742682feb969c62af18f2804a76ded5ac3b533dbd83ada",
    "transitions": "65cff18b92bd591fbd214f37d2b50d472635879a43df8990bb9642b507597005",
}
GROUPS = {
    "occurrence": [
        (0, 0, "#f2ecda"), (1, 9, "#9abae1"), (10, 49, "#477ca8"),
        (50, 99, "#164772"), (100, 100, "#081c45"), (255, 255, "#a6a29b"),
    ],
    "seasonality": [
        (0, 0, "#f2ecda"), (1, 3, "#9abae1"), (4, 7, "#477ca8"),
        (8, 11, "#164772"), (12, 12, "#081c45"), (255, 255, "#a6a29b"),
    ],
    "transitions": [
        (0, 0, "#f2ecda"), (1, 1, "#114780"), (2, 2, "#007550"),
        (3, 3, "#b32541"), (4, 4, "#65b5d1"), (5, 5, "#709124"),
        (6, 6, "#bf6872"), (7, 7, "#cf602b"), (8, 8, "#db991d"),
        (9, 9, "#685e75"), (10, 10, "#989ba0"), (255, 255, "#a6a29b"),
    ],
}


def palette_for(groups):
    palette = np.full((256, 3), 255, dtype=np.uint8)
    for first, last, color in groups:
        palette[first:last + 1] = tuple(bytes.fromhex(color[1:]))
    return palette


def extract(path, expected_hash, groups):
    if hashlib.sha256(path.read_bytes()).hexdigest() != expected_hash:
        raise ValueError(f"Tile differs from the cited source: {path.name}")
    with rasterio.open(path) as source:
        if source.crs.to_epsg() != 4326:
            raise ValueError("Expected a longitude-latitude grid")
        window = from_bounds(*REGION, source.transform).round(6).round_offsets().round_lengths()
        if not np.allclose(source.window_bounds(window), REGION, rtol=0, atol=1e-8):
            raise ValueError("Crop does not align with the source cells")
        samples = source.read(1, window=window)
        affine = source.window_transform(window)

    permitted = [code for first, last, _ in groups for code in range(first, last + 1)]
    if not np.isin(samples, permitted).all():
        raise ValueError("Unrecognized class code in crop")

    height, width = samples.shape
    longitudes = affine.c + (np.arange(width) + 0.5) * affine.a
    latitudes = affine.f + (np.arange(height) + 0.5) * affine.e
    row_km2 = 6371008.8 ** 2 * np.radians(affine.a) * (
        np.sin(np.radians(latitudes - affine.e / 2)) -
        np.sin(np.radians(latitudes + affine.e / 2))
    ) / 1e6

    windows = {}
    for name, (west, south, east, north) in WINDOWS.items():
        rows = (south <= latitudes) & (latitudes < north)
        columns = (west <= longitudes) & (longitudes < east)
        subset = samples[np.ix_(rows, columns)]
        counts = np.bincount(subset.ravel(), minlength=256)
        areas = np.bincount(
            subset.ravel(), weights=np.repeat(row_km2[rows], subset.shape[1]), minlength=256
        )
        windows[name] = [
            [int(counts[first:last + 1].sum()), round(float(areas[first:last + 1].sum()), 4)]
            for first, last, _ in groups
        ]
    return samples, windows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tiles", type=Path)
    args = parser.parse_args()
    result = {"bounds": REGION, "windows": WINDOWS, "layers": {}}
    for layer, groups in GROUPS.items():
        filename = f"{layer}_30E_40N_v1_5_2024.tif"
        samples, windows = extract(args.tiles / filename, HASHES[layer], groups)
        height, width = samples.shape
        display_width = round(width * np.cos(np.radians((REGION[1] + REGION[3]) / 2)))
        name = f"water-surface-{layer}.png"
        raster = Image.fromarray(palette_for(groups)[samples])
        raster.resize((display_width, height), Image.Resampling.NEAREST).save(
            ROOT / "assets" / name, optimize=True
        )
        result["shape"] = [width, height]
        result["layers"][layer] = {
            "file": name,
            "tile": filename,
            "sha256": HASHES[layer],
            "imageSize": [display_width, height],
            "groups": groups,
            "windows": windows,
        }
    (ROOT / "content" / "twenty-fourth-batch-surface-water.json").write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
