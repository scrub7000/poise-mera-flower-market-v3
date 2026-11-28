#!/usr/bin/env python3
"""
Generates the illustrated floral PLACEHOLDER images used by the concept site.

These are original vector illustrations, not photographs, and not Poise Mera
products. Replace them with real Poise Mera photography once permission is given
(see README.md -> "Replacing placeholder images").

Run:  python3 tools/generate-placeholders.py
Output: images/placeholders/*.svg
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "images" / "placeholders"
OUT.mkdir(parents=True, exist_ok=True)

# Palette families: (background stops, flower colour sets, leaf colours)
PALETTES = {
    "rose":     (["#F9DCDD", "#F2B8BF"], [["#B8235A", "#D9467A", "#F28AAA"], ["#E86A92", "#F6A9BF", "#FCD9E3"], ["#FFFDF8", "#F7E7DA", "#EBCFBF"]]),
    "marigold": (["#FCE7C2", "#F6C57A"], [["#E0731F", "#F2A93B", "#FBD27A"], ["#F07A5A", "#F7A58A", "#FCD3C2"], ["#FFFDF8", "#FBEFD6", "#F2DDB0"]]),
    "lilac":    (["#E7DEF6", "#C9B8EA"], [["#6B4FA0", "#9478C8", "#C2AEE8"], ["#B9A6E0", "#D9CCF2", "#F1EBFB"], ["#E86A92", "#F6A9BF", "#FCD9E3"]]),
    "coral":    (["#FDE0D6", "#F7B3A0"], [["#D2452F", "#F07A5A", "#F9AE96"], ["#F2A93B", "#F8CC7E", "#FCE6BB"], ["#FFFDF8", "#FAEBE3", "#F1D3C6"]]),
    "ivory":    (["#FBF5EC", "#EFE3D0"], [["#FFFDF8", "#F4EADF", "#E6D3C0"], ["#F6D6D3", "#F9E6E3", "#FFF6F4"], ["#B9A6E0", "#D9CCF2", "#F1EBFB"]]),
    "forest":   (["#1F4D36", "#143424"], [["#F28AAA", "#F6B4C8", "#FCDCE6"], ["#F2A93B", "#F8CC7E", "#FCE6BB"], ["#FFFDF8", "#F4EADF", "#E6D3C0"]]),
}
LEAVES = ["#2F6B47", "#4E8A5E", "#7FAF7A", "#1F4D36"]


def petal_path(cx, cy, length, width, angle):
    """A single teardrop petal from the centre outward."""
    a = math.radians(angle)
    tipx, tipy = cx + length * math.cos(a), cy + length * math.sin(a)
    px, py = -math.sin(a), math.cos(a)
    c1x = cx + length * 0.45 * math.cos(a) + width * px
    c1y = cy + length * 0.45 * math.sin(a) + width * py
    c2x = cx + length * 0.45 * math.cos(a) - width * px
    c2y = cy + length * 0.45 * math.sin(a) - width * py
    return (f"M{cx:.1f},{cy:.1f} Q{c1x:.1f},{c1y:.1f} {tipx:.1f},{tipy:.1f} "
            f"Q{c2x:.1f},{c2y:.1f} {cx:.1f},{cy:.1f}Z")


def bloom(cx, cy, r, cols, rng):
    """Layered peony / garden-rose style bloom."""
    out = []
    layers = [(1.0, 9, cols[2]), (0.78, 8, cols[1]), (0.56, 7, cols[0]), (0.34, 6, cols[1])]
    rot = rng.uniform(0, 360)
    for scale, n, col in layers:
        for i in range(n):
            ang = rot + i * 360 / n + rng.uniform(-8, 8)
            out.append(f'<path d="{petal_path(cx, cy, r*scale, r*scale*0.85, ang)}" fill="{col}" '
                       f'stroke="{cols[0]}" stroke-opacity=".25" stroke-width="1.2"/>')
        rot += 360 / n / 2
    out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r*0.12:.1f}" fill="{cols[0]}"/>')
    return "".join(out)


def daisy(cx, cy, r, cols, rng):
    out = []
    n = rng.choice([12, 14, 16])
    rot = rng.uniform(0, 360)
    for i in range(n):
        ang = rot + i * 360 / n
        out.append(f'<path d="{petal_path(cx, cy, r, r*0.22, ang)}" fill="{cols[2]}" '
                   f'stroke="{cols[1]}" stroke-width="1"/>')
    out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r*0.26:.1f}" fill="#E9A23B"/>')
    out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r*0.14:.1f}" fill="#B86B17" opacity=".6"/>')
    return "".join(out)


def tulip(cx, cy, r, cols, rng):
    w, h = r * 0.9, r * 1.2
    return (f'<path d="M{cx-w:.1f},{cy-h*0.2:.1f} Q{cx-w*1.05:.1f},{cy+h*0.7:.1f} {cx:.1f},{cy+h*0.75:.1f} '
            f'Q{cx+w*1.05:.1f},{cy+h*0.7:.1f} {cx+w:.1f},{cy-h*0.2:.1f} L{cx+w*0.5:.1f},{cy+h*0.1:.1f} '
            f'L{cx:.1f},{cy-h*0.45:.1f} L{cx-w*0.5:.1f},{cy+h*0.1:.1f}Z" fill="{cols[0]}"/>'
            f'<path d="M{cx-w*0.45:.1f},{cy:.1f} Q{cx:.1f},{cy+h*0.9:.1f} {cx+w*0.45:.1f},{cy:.1f} '
            f'L{cx:.1f},{cy-h*0.3:.1f}Z" fill="{cols[1]}" opacity=".85"/>')


def leaf(x, y, length, angle, col):
    return f'<path d="{petal_path(x, y, length, length*0.28, angle)}" fill="{col}" opacity=".95"/>'


def stem(x1, y1, x2, y2, rng):
    mx = (x1 + x2) / 2 + rng.uniform(-60, 60)
    return (f'<path d="M{x1:.1f},{y1:.1f} Q{mx:.1f},{(y1+y2)/2:.1f} {x2:.1f},{y2:.1f}" '
            f'stroke="#2F6B47" stroke-width="6" fill="none" stroke-linecap="round"/>')


def composition(name, palette, w, h, seed, count):
    rng = random.Random(seed)
    bg, flowers = PALETTES[palette]
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
             f'role="img" aria-label="Illustrated flower placeholder">',
             f'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
             f'<stop offset="0" stop-color="{bg[0]}"/><stop offset="1" stop-color="{bg[1]}"/></linearGradient>'
             f'<radialGradient id="glow" cx=".3" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/>'
             f'<stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>',
             f'<rect width="{w}" height="{h}" fill="url(#g)"/><rect width="{w}" height="{h}" fill="url(#glow)"/>']
    # Gathering point for stems (bouquet tie)
    gx, gy = w * rng.uniform(0.42, 0.58), h * 1.05
    heads = []
    for _ in range(count):
        cx = rng.uniform(w * 0.12, w * 0.88)
        cy = rng.uniform(h * 0.12, h * 0.72)
        r = rng.uniform(min(w, h) * 0.09, min(w, h) * 0.2)
        heads.append((cx, cy, r))
    for cx, cy, r in heads:
        parts.append(stem(cx, cy, gx, gy, rng))
    for _ in range(count + 3):
        lx = rng.uniform(w * 0.1, w * 0.9)
        ly = rng.uniform(h * 0.3, h * 0.95)
        parts.append(leaf(lx, ly, rng.uniform(60, 140), rng.uniform(0, 360), rng.choice(LEAVES)))
    heads.sort(key=lambda t: t[2])
    for cx, cy, r in heads:
        cols = rng.choice(flowers)
        kind = rng.choices(["bloom", "daisy", "tulip"], weights=[7, 3, 1])[0]
        parts.append({"bloom": bloom, "daisy": daisy, "tulip": tulip}[kind](cx, cy, r, cols, rng))
    parts.append("</svg>")
    (OUT / f"{name}.svg").write_text("".join(parts), encoding="utf-8")


JOBS = [
    # name, palette, width, height, seed, number of flower heads
    ("hero-main", "rose", 900, 1200, 11, 11),
    ("hero-secondary", "marigold", 700, 900, 23, 7),
    ("hero-tertiary", "lilac", 600, 600, 37, 5),
    ("featured-1", "rose", 800, 1000, 41, 8),
    ("featured-2", "marigold", 800, 1000, 53, 8),
    ("featured-3", "lilac", 800, 1000, 67, 8),
    ("featured-4", "ivory", 800, 1000, 71, 8),
    ("collection-rose", "rose", 1000, 1000, 83, 9),
    ("collection-marigold", "marigold", 1000, 1000, 97, 9),
    ("collection-lilac", "lilac", 1000, 1000, 101, 9),
    ("collection-coral", "coral", 1000, 1000, 113, 9),
    ("collection-ivory", "ivory", 1000, 1000, 127, 9),
    ("about", "forest", 900, 1100, 131, 9),
    ("gallery-1", "coral", 800, 1100, 139, 7),
    ("gallery-2", "lilac", 800, 600, 149, 6),
    ("gallery-3", "rose", 800, 800, 151, 7),
    ("gallery-4", "forest", 800, 1100, 157, 7),
    ("gallery-5", "marigold", 800, 800, 163, 7),
    ("gallery-6", "ivory", 800, 600, 167, 6),
    ("gallery-7", "rose", 800, 1100, 173, 8),
    ("gallery-8", "coral", 800, 800, 179, 6),
]

if __name__ == "__main__":
    for job in JOBS:
        composition(*job)
    print(f"Wrote {len(JOBS)} placeholder illustrations to {OUT}")
