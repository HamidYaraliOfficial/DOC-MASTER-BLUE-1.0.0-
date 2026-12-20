#!/usr/bin/env python3
"""Generates the DOC MASTER BLUE logo and Android launcher icons (Pillow)."""
import os, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = Image.LANCZOS

def glyph(N, scale=1.0):
    S = N * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    u = S / 100 * scale; o = (S - 100 * u) / 2
    P = lambda x, y: (o + x * u, o + y * u)
    d.polygon([P(24, 14), P(54, 14), P(66, 26), P(66, 78), P(24, 78)], fill=(255, 255, 255, 255))
    d.polygon([P(54, 14), P(66, 26), P(54, 26)], fill=(156, 194, 255, 255))
    for y, x2 in [(36, 56), (46, 56), (56, 44)]:
        d.rounded_rectangle([*P(32, y - 2), *P(x2, y + 2)], radius=2 * u, fill=(21, 101, 216, 255))
    d.rounded_rectangle([*P(16, 63), *P(74, 67)], radius=2 * u, fill=(41, 121, 255, 255))
    cx, cy = P(66, 68); r = 15 * u
    d.line([P(77, 79), P(89, 91)], fill=(9, 43, 85, 255), width=int(9 * u))
    d.line([P(77, 79), P(89, 91)], fill=(255, 255, 255, 255), width=int(5 * u))
    d.ellipse([cx - r - 2.5 * u, cy - r - 2.5 * u, cx + r + 2.5 * u, cy + r + 2.5 * u], fill=(9, 43, 85, 255))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 255, 255, 255))
    d.ellipse([cx - r + 4 * u, cy - r + 4 * u, cx + r - 4 * u, cy + r - 4 * u], fill=(41, 121, 255, 255))
    return im.resize((N, N), L)

def tile(N):
    S = N * 2; g = Image.new('RGBA', (S, S))
    px = g.load()
    for y in range(S):
        t = y / S; c = (int(21 + (9 - 21) * t * .9), int(101 + (43 - 101) * t * .9), int(216 + (85 - 216) * t * .9), 255)
        for x in range(S): px[x, y] = c
    m = Image.new('L', (S, S), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .22), fill=255)
    g.putalpha(m); g = g.resize((N, N), L)
    g.alpha_composite(glyph(N, .92)); return g

os.makedirs(f'{R}/assets', exist_ok=True)
tile(1024).save(f'{R}/assets/logo.png'); tile(512).save(f'{R}/assets/logo-512.png')
res = f'{R}/android/res'
for d, a, f in [('mdpi', 48, 108), ('hdpi', 72, 162), ('xhdpi', 96, 216), ('xxhdpi', 144, 324), ('xxxhdpi', 192, 432)]:
    p = f'{res}/mipmap-{d}'; os.makedirs(p, exist_ok=True)
    tile(a).save(f'{p}/ic_launcher.png'); glyph(f, .66).save(f'{p}/ic_launcher_fg.png')
print('icons ok')
