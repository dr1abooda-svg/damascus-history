"""Prepare the Damascus atlas extract from DLR's WSF Evolution tile.

Run with Python, NumPy and Pillow:
  python scripts/prepare-settlement-grid.py path/to/WSFevolution_v1_36_32.tif
"""
import argparse
import hashlib
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image

TILE = "WSFevolution_v1_36_32"
TILE_SHA256 = "99a4c122b483ad602aa8dc8922de3db00b566c6298b691f9fbfbe16108c17779"
CROP = (36.18, 33.44, 36.46, 33.61)
WINDOWS = {
    "mezzeh": (36.222, 33.485, 36.265, 33.523),
    "barzeh-damascus": (36.299, 33.547, 36.342, 33.585),
    "qaboun-damascus": (36.327, 33.514, 36.370, 33.552),
}
YEARS = tuple(range(1985, 2016))
CELL_SCALE_RADIUS = 6371008.8
ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tile", type=Path)
    path = parser.parse_args().tile
    if hashlib.sha256(path.read_bytes()).hexdigest() != TILE_SHA256:
        raise ValueError("Input differs from the cited DLR tile")

    with Image.open(path) as original:
        dx, dy, _ = original.tag_v2[33550]
        _, _, _, west, north, _ = original.tag_v2[33922]
        tile_east = west + dx * original.width
        tile_south = north - dy * original.height
        if not (west <= CROP[0] < CROP[2] <= tile_east and
                tile_south <= CROP[1] < CROP[3] <= north):
            raise ValueError("Crop must be inside the raster")
        left = math.floor((CROP[0] - west) / dx)
        top = math.floor((north - CROP[3]) / dy)
        right = math.ceil((CROP[2] - west) / dx)
        bottom = math.ceil((north - CROP[1]) / dy)
        year = np.asarray(original.crop((left, top, right, bottom)))

    if not np.all((year == 0) | ((1985 <= year) & (year <= 2015))):
        raise ValueError("Unexpected WSF class code")

    width, height = right - left, bottom - top
    bounds = [west + left * dx, north - bottom * dy,
              west + right * dx, north - top * dy]
    centers_x = bounds[0] + (np.arange(width) + 0.5) * dx
    top_lat = bounds[3] - np.arange(height) * dy
    cell_km2 = CELL_SCALE_RADIUS ** 2 * math.radians(dx) * (
        np.sin(np.radians(top_lat)) - np.sin(np.radians(top_lat - dy))
    ) / 1_000_000
    centers_y = top_lat - dy / 2

    def summarize(box):
        w, s, e, n = box
        columns = (w <= centers_x) & (centers_x < e)
        rows = (s <= centers_y) & (centers_y < n)
        selection = year[np.ix_(rows, columns)]
        area = np.repeat(cell_km2[rows], selection.shape[1])
        built = selection > 0
        bins = selection[built].astype(np.int64) - 1985
        counts = np.bincount(bins, minlength=len(YEARS)).cumsum()
        areas = np.bincount(bins, weights=area[built.ravel()],
                            minlength=len(YEARS)).cumsum()
        return {"bounds": box, "cells": counts.tolist(),
                "km2": np.round(areas, 3).tolist()}

    index = np.where(year == 0, 0, year - 1984).astype(np.uint8)
    Image.fromarray(index).save(ROOT / "assets" / "damascus-settlement-year.png",
                               optimize=True)
    # The overview uses the same cells and a four-period legend for printing.
    overview = np.zeros((height, width, 3), dtype=np.uint8)
    overview[:] = (246, 241, 227)
    for last, color in ((2015, (154, 70, 39)), (2004, (210, 148, 83)),
                        (1994, (95, 139, 137)), (1985, (39, 83, 89))):
        overview[(year > 0) & (year <= last)] = color
    overview_width = round(width * math.cos(math.radians(sum(CROP[1::2]) / 2)))
    Image.fromarray(overview).resize((overview_width, height), Image.Resampling.NEAREST).save(
        ROOT / "assets" / "damascus-settlement-overview.png", optimize=True
    )

    metadata = {
        "tile": TILE, "sha256": TILE_SHA256, "crs": "EPSG:4326",
        "source": "https://catalogue.geoservice.dlr.de/web/datasets/wsf_evo",
        "license": "https://creativecommons.org/licenses/by/4.0/",
        "crop": [left, top, right, bottom], "shape": [width, height], "overviewShape": [overview_width, height],
        "years": YEARS, "full": summarize(bounds),
        "windows": {name: summarize(box) for name, box in WINDOWS.items()},
    }
    file = ROOT / "content" / "twenty-first-batch-settlement-grid.json"
    file.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
                    encoding="utf-8")


if __name__ == "__main__":
    main()
