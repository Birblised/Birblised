#!/usr/bin/env python3
"""Render the Robertson Hunting tartan in ancient colours as a seamless tile.

Sett (symmetric, pivots on the first and last stripe):
  B/24 K4 B4 K4 B4 K24 G32 K2 R4 K2 G32 K24 B24 K2 W/6
"Ancient" is the colourway: the softer, lighter shades of old natural dyes.
The tile is woven as a 2/2 twill so the crossings blend as real cloth does.

Usage: python3 tools/make_tartan.py OUT.png [pixels-per-thread]
"""
import sys
from PIL import Image

ANCIENT = {
    "B": (78, 118, 152),   # ancient blue
    "K": (52, 56, 52),     # ancient black (charcoal)
    "G": (86, 126, 62),    # ancient green
    "R": (204, 84, 52),    # ancient red (orange-red)
    "W": (232, 226, 208),  # white
}
SETT = [("B", 24), ("K", 4), ("B", 4), ("K", 4), ("B", 4), ("K", 24), ("G", 32),
        ("K", 2), ("R", 4), ("K", 2), ("G", 32), ("K", 24), ("B", 24), ("K", 2), ("W", 6)]


def build(scale: int) -> Image.Image:
    # Symmetric sett: forward half then mirrored half, each pivot used once at full count.
    fwd = []
    for c, n in SETT:
        fwd += [c] * n
    first, last = SETT[0][1], SETT[-1][1]
    # forward runs from mid-first-pivot to mid-last-pivot; mirror back again
    a = fwd[first // 2: len(fwd) - last // 2]
    seq = a + a[::-1]
    size = len(seq) * scale
    img = Image.new("RGB", (size, size))
    px = img.load()
    for y in range(size):
        weft = ANCIENT[seq[y // scale]]
        for x in range(size):
            warp = ANCIENT[seq[x // scale]]
            # 2/2 twill: warp over two, under two, stepping one thread per row
            over = ((x // scale) + (y // scale)) % 4 < 2
            px[x, y] = warp if over else weft
    return img


if __name__ == "__main__":
    out = sys.argv[1]
    scale = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    img = build(scale)
    img.save(out, optimize=True)
    print(out, img.size)
