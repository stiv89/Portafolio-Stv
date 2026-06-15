#!/usr/bin/env python3
"""
Mejora PNGs oscuros: CLAHE en canal L (LAB) + gamma opcional.
Uso:
  python enhance_pngs.py
  python enhance_pngs.py entrada.png
  python enhance_pngs.py ./carpeta --out ./salida
  python enhance_pngs.py foto.png --variations
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

# (gamma, clip_limit): gamma menor = más luz; clip mayor = más contraste local
LUZ_PRESETS: list[tuple[float, float]] = [
    (g, c)
    for g in (0.60, 0.70, 0.80, 0.90)
    for c in (2.0, 2.5, 3.0, 3.5)
]


def _read_bgr(path: Path) -> np.ndarray:
    img = cv2.imdecode(np.fromfile(path, dtype=np.uint8), cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError(f"No se pudo leer la imagen: {path}")
    return img


def _write_png(path: Path, bgr: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    ok, buf = cv2.imencode(".png", bgr)
    if not ok:
        raise RuntimeError(f"No se pudo codificar PNG: {path}")
    buf.tofile(str(path))


def enhance_bgr(
    bgr: np.ndarray,
    *,
    clip_limit: float,
    tile_size: int,
    gamma: float,
) -> np.ndarray:
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=clip_limit, tileGridSize=(tile_size, tile_size))
    l2 = clahe.apply(l)
    lab2 = cv2.merge([l2, a, b])
    out = cv2.cvtColor(lab2, cv2.COLOR_LAB2BGR)
    if gamma != 1.0:
        inv = 1.0 / gamma
        table = (np.linspace(0, 1, 256) ** inv * 255).astype(np.uint8)
        out = cv2.LUT(out, table)
    return out


def _variation_filename(idx: int, gamma: float, clip_limit: float) -> str:
    g = int(round(gamma * 100))
    c = int(round(clip_limit * 100))
    return f"luz_{idx:02d}_g{g:03d}_c{c:03d}.png"


def main() -> int:
    p = argparse.ArgumentParser(description="Mejora PNGs oscuros (CLAHE + gamma opcional).")
    p.add_argument(
        "paths",
        nargs="*",
        type=Path,
        default=(),
        help="Archivo(s) .png o carpetas (omitir = todos los .png del directorio actual)",
    )
    p.add_argument(
        "--out",
        type=Path,
        default=None,
        help="Carpeta de salida (por defecto: junto al archivo, sufijo _enhanced)",
    )
    p.add_argument(
        "--suffix",
        default="_enhanced",
        help="Sufijo si no usas --out (default: _enhanced)",
    )
    p.add_argument("--clip", type=float, default=2.5, help="CLAHE clip limit (default 2.5)")
    p.add_argument("--tile", type=int, default=8, help="CLAHE tile size (default 8)")
    p.add_argument("--gamma", type=float, default=1.0, help="Gamma <1 aclara (default 1.0)")
    p.add_argument(
        "--variations",
        action="store_true",
        help="Crea una carpeta por imagen con todas las variaciones de luz (gamma × CLAHE)",
    )
    p.add_argument(
        "--variations-name",
        default="_luz_variaciones",
        help="Sufijo del nombre de carpeta (default: _luz_variaciones)",
    )

    args = p.parse_args()

    path_inputs = list(args.paths) if args.paths else [Path(".")]

    pngs: list[Path] = []
    for path in path_inputs:
        path = path.resolve()
        if path.is_dir():
            pngs.extend(sorted(path.glob("*.png")))
        elif path.suffix.lower() == ".png":
            pngs.append(path)
        else:
            print(f"Aviso: se omite (no es .png ni carpeta): {path}", file=sys.stderr)

    if not pngs:
        print("No hay archivos .png para procesar.", file=sys.stderr)
        return 1

    out_dir = args.out.resolve() if args.out else None
    if out_dir:
        out_dir.mkdir(parents=True, exist_ok=True)

    tile = max(2, args.tile)

    for src in pngs:
        bgr = _read_bgr(src)

        if args.variations:
            if out_dir:
                var_root = out_dir / (src.stem + args.variations_name)
            else:
                var_root = src.parent / (src.stem + args.variations_name)
            var_root.mkdir(parents=True, exist_ok=True)
            for idx, (gamma, clip_limit) in enumerate(LUZ_PRESETS, start=1):
                out = enhance_bgr(
                    bgr,
                    clip_limit=clip_limit,
                    tile_size=tile,
                    gamma=gamma,
                )
                dst = var_root / _variation_filename(idx, gamma, clip_limit)
                _write_png(dst, out)
                print(dst)
            continue

        out = enhance_bgr(
            bgr,
            clip_limit=args.clip,
            tile_size=tile,
            gamma=args.gamma,
        )
        if out_dir:
            dst = out_dir / (src.stem + ".png")
        else:
            dst = src.with_name(src.stem + args.suffix + ".png")
        _write_png(dst, out)
        print(dst)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
