#!/usr/bin/env python3
"""
Lamalight Motion-Graphics Video Pipeline (Frame-by-Frame Canvas -> FFmpeg)
---------------------------------------------------------------------------
Draws each of the 10 candle-making lessons frame by frame using Pillow +
arabic_reshaper + python-bidi, animating the exact physical mechanism that
explains the story (melt points, 0.86 scale math, wick melt pools, thermal
curve, double-glass floral safety barrier, etc.), with diagonal wipe
transitions, subtle camera zoom, and synthesized warm chime audio cues.

Outputs:
  public/videos/lesson-01.mp4 .. lesson-10.mp4
  public/videos/lesson-01-poster.jpg .. lesson-10-poster.jpg
"""

import math
import os
import struct
import subprocess
import sys
import wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "videos"
BATCH_FILE = Path(__file__).resolve().parent / "batch_lessons.txt"

W, H = 1280, 720
FPS = 25
DURATION = 10.0  # seconds per lesson
TOTAL_FRAMES = int(FPS * DURATION)

# Brand Palette (Candlelight Espresso + Warm Paper + Brushed Gold)
BG_DARK = (24, 17, 12)
BG_CARD = (38, 27, 19)
PAPER = (244, 237, 224)
RUST = (163, 82, 34)
GOLD = (240, 178, 67)
AMBER = (214, 149, 43)
GLOW = (254, 241, 199)
MUTED = (185, 163, 133)
BORDER = (74, 54, 37)
GREEN_OK = (126, 196, 138)
RED_WARN = (224, 102, 84)
WATER_BLUE = (106, 168, 212)


def load_font(path: str, size: int):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


FONT_HEAD_LG = load_font("/System/Library/Fonts/Supplemental/Georgia Bold.ttf", 46)
FONT_HEAD_MD = load_font("/System/Library/Fonts/Supplemental/Georgia Bold.ttf", 30)
FONT_HEAD_SM = load_font("/System/Library/Fonts/Supplemental/Georgia.ttf", 22)
FONT_SANS_MD = load_font("/System/Library/Fonts/Helvetica.ttc", 22)
FONT_SANS_SM = load_font("/System/Library/Fonts/Helvetica.ttc", 18)
FONT_MONO_LG = load_font("/System/Library/Fonts/Helvetica.ttc", 44)
FONT_AR_LG = load_font("/System/Library/Fonts/GeezaPro.ttc", 36)
FONT_AR_MD = load_font("/System/Library/Fonts/GeezaPro.ttc", 24)


def ar(text: str) -> str:
    """Return clean logical-order Unicode Arabic; Pillow 11 + HarfBuzz shapes RTL natively."""
    return text


def clamp(v: float, lo: float = 0.0, hi: float = 1.0) -> float:
    return max(lo, min(hi, v))


def ease_out_cubic(x: float) -> float:
    x = clamp(x)
    return 1.0 - (1.0 - x) ** 3


def ease_in_out(x: float) -> float:
    x = clamp(x)
    return 3 * x * x - 2 * x * x * x


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * clamp(t)


def parse_lessons():
    lessons = []
    for raw in BATCH_FILE.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split("|")]
        lessons.append({
            "code": parts[0],
            "en_title": parts[1],
            "ar_title": parts[2],
            "metric": parts[3],
            "en_sub": parts[4],
            "ar_sub": parts[5],
        })
    return lessons


def synthesize_audio(wav_path: Path, seed_idx: int):
    """Synthesize a gentle warm pentatonic chime track (10s, 44.1kHz mono)."""
    sr = 44100
    n_samples = int(sr * DURATION)
    # Warm pentatonic notes (Hz)
    notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]
    root = notes[seed_idx % len(notes)]
    fifth = root * 1.5
    octave = root * 2.0
    chimes = [
        (0.2, root, 1.8, 0.14),
        (2.4, fifth, 2.0, 0.12),
        (5.5, octave, 2.2, 0.11),
        (8.0, fifth, 1.6, 0.10),
    ]

    with wave.open(str(wav_path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sr
            # Soft warm pad
            val = 0.025 * math.sin(2 * math.pi * (root / 2) * t) * math.sin(math.pi * t / DURATION)
            for start, freq, dur, amp in chimes:
                if start <= t <= start + dur:
                    dt = t - start
                    env = math.exp(-dt * 2.6) * min(1.0, dt / 0.02)
                    val += amp * env * (
                        0.75 * math.sin(2 * math.pi * freq * dt)
                        + 0.25 * math.sin(2 * math.pi * freq * 2.0 * dt)
                    )
            s = max(-32767, min(32767, int(val * 32767)))
            frames.extend(struct.pack("<h", s))
        wf.writeframes(bytes(frames))


def draw_centered(draw: ImageDraw.ImageDraw, text: str, cx: float, y: float, font, fill):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    draw.text((cx - tw / 2, y), text, font=font, fill=fill)


def draw_flame(draw: ImageDraw.ImageDraw, cx: float, cy: float, scale: float, t: float):
    """Draw a gently flickering candlelight flame."""
    sway = math.sin(t * 7.0) * 3.5 * scale
    pulse = 1.0 + 0.06 * math.sin(t * 11.0)
    # Outer glow halo
    for r, col in [(48 * scale, (65, 42, 18)), (32 * scale, (115, 72, 24))]:
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    # Outer orange flame
    h = 34 * scale * pulse
    w = 13 * scale
    draw.polygon([
        (cx + sway, cy - h),
        (cx + w, cy - h * 0.2),
        (cx, cy + 8 * scale),
        (cx - w, cy - h * 0.2),
    ], fill=GOLD)
    # Inner bright core
    draw.polygon([
        (cx + sway * 0.6, cy - h * 0.62),
        (cx + w * 0.48, cy - h * 0.15),
        (cx, cy + 4 * scale),
        (cx - w * 0.48, cy - h * 0.15),
    ], fill=GLOW)


def draw_header_and_footer(draw: ImageDraw.ImageDraw, lesson: dict, t: float):
    """Consistent Lamalight studio framing with independent Arabic + English labels."""
    # Subtle grid / border frame
    draw.rectangle((28, 24, W - 28, H - 24), outline=BORDER, width=2)

    # Top bar: Lesson badge + Brand
    badge_text = f"LAMALIGHT ACADEMY  •  LESSON {lesson['code']}"
    draw.text((54, 42), badge_text, font=FONT_SANS_SM, fill=GOLD)

    # Key Metric pill on top right
    metric = lesson["metric"]
    bbox = draw.textbbox((0, 0), metric, font=FONT_SANS_SM)
    mw = bbox[2] - bbox[0] + 34
    draw.rounded_rectangle((W - 54 - mw, 36, W - 54, 70), radius=16, fill=BG_CARD, outline=GOLD, width=2)
    draw_centered(draw, metric, W - 54 - mw / 2, 43, FONT_SANS_SM, GLOW)

    # Main Bilingual Title
    draw.text((54, 78), lesson["en_title"], font=FONT_HEAD_MD, fill=PAPER)
    ar_title = ar(lesson["ar_title"])
    ab = draw.textbbox((0, 0), ar_title, font=FONT_AR_MD, direction="rtl", language="ar")
    draw.text((W - 54 - (ab[2] - ab[0]), 80), ar_title, font=FONT_AR_MD, fill=GOLD, direction="rtl", language="ar")

    # Divider line
    draw.line((54, 128, W - 54, 128), fill=BORDER, width=1)

    # Bottom caption strip (readable even with sound off)
    draw.rectangle((30, H - 118, W - 30, H - 26), fill=(30, 21, 15))
    draw.line((30, H - 118, W - 30, H - 118), fill=BORDER, width=1)
    draw_centered(draw, lesson["en_sub"], W / 2, H - 104, FONT_SANS_MD, PAPER)
    ar_sub = ar(lesson["ar_sub"])
    sb = draw.textbbox((0, 0), ar_sub, font=FONT_AR_MD, direction="rtl", language="ar")
    draw.text((W / 2 - (sb[2] - sb[0]) / 2, H - 70), ar_sub, font=FONT_AR_MD, fill=GOLD, direction="rtl", language="ar")

    # Progress bar along very bottom
    prog = clamp(t / DURATION)
    draw.rectangle((30, H - 30, 30 + (W - 60) * prog, H - 26), fill=GOLD)


# ========================================================================
# 10 Custom Visual Story Scenes — "Animate the thing that explains the story"
# ========================================================================

def scene_01_wax(draw: ImageDraw.ImageDraw, t: float):
    """Three wax columns melting at their true melt points (42°C, 52°C, 63°C)."""
    p = ease_in_out((t - 0.8) / 6.5)
    temp = lerp(25, 68, p)
    draw_centered(draw, f"Heat: {temp:.0f}°C", W / 2, 146, FONT_HEAD_MD, GLOW)

    waxes = [
        ("Coconut Wax", "40–45°C", 42, (238, 232, 220), 330),
        ("100% Soy Wax (Best)", "49-55°C", 52, GOLD, 640),
        ("Beeswax", "62–64°C", 63, (212, 142, 48), 950),
    ]
    for name, rng, melt_c, col, cx in waxes:
        # Jar outline
        draw.rounded_rectangle((cx - 95, 220, cx + 95, 515), radius=14, fill=BG_CARD, outline=BORDER, width=3)
        melt_frac = clamp((temp - (melt_c - 6)) / 12.0)
        # Solid flakes shrinking as liquid pool rises
        liq_h = int(200 * melt_frac)
        if liq_h > 4:
            draw.rounded_rectangle((cx - 86, 505 - liq_h, cx + 86, 505), radius=8, fill=col)
        # Unmelted flakes above
        flake_count = int(12 * (1.0 - melt_frac))
        for k in range(flake_count):
            fx = cx - 64 + (k % 4) * 38
            fy = 470 - (k // 4) * 34 - liq_h * 0.4
            draw.rounded_rectangle((fx, fy, fx + 24, fy + 16), radius=4, fill=PAPER, outline=BORDER)
        draw_centered(draw, name, cx, 528, FONT_SANS_MD, GLOW if "Soy" in name else PAPER)
        draw_centered(draw, rng, cx, 558, FONT_SANS_SM, GOLD)


def scene_02_double_boiler(draw: ImageDraw.ImageDraw, t: float):
    """Double-boiler cross-section: simmering water gently warming inner wax pitcher."""
    p = ease_in_out((t - 0.6) / 7.0)
    cx = W / 2
    # Outer pot
    draw.rounded_rectangle((cx - 240, 260, cx + 240, 520), radius=24, fill=BG_CARD, outline=MUTED, width=4)
    # Simmering water layer
    draw.rounded_rectangle((cx - 230, 385, cx + 230, 512), radius=16, fill=(46, 86, 118))
    # Animated simmering bubbles
    for b in range(10):
        bx = cx - 190 + b * 42
        by = 500 - ((t * 55 + b * 27) % 105)
        draw.ellipse((bx - 6, by - 6, bx + 6, by + 6), outline=WATER_BLUE, width=2)
    # Inner stainless pitcher suspended inside
    draw.rounded_rectangle((cx - 125, 195, cx + 125, 455), radius=14, fill=(64, 54, 46), outline=PAPER, width=3)
    # Melted soy wax rising inside pitcher
    wax_h = int(lerp(50, 175, p))
    draw.rounded_rectangle((cx - 115, 445 - wax_h, cx + 115, 445), radius=8, fill=GOLD)
    # Heat transfer arrows
    for ax in (cx - 165, cx + 165):
        ay = 445 - (t * 35 % 40)
        draw.line((ax, ay + 25, ax, ay), fill=AMBER, width=4)
        draw.polygon([(ax, ay - 10), (ax - 8, ay + 4), (ax + 8, ay + 4)], fill=AMBER)
    # Labels
    draw.text((130, 310), "Stainless Pitcher", font=FONT_SANS_MD, fill=PAPER)
    draw.text((130, 430), "Simmering Water", font=FONT_SANS_MD, fill=WATER_BLUE)
    draw.text((920, 320), f"Wax: {lerp(28, 85, p):.0f}°C", font=FONT_HEAD_MD, fill=GOLD)
    draw.text((920, 368), "No Direct Flame", font=FONT_SANS_MD, fill=GREEN_OK)


def scene_03_formula(draw: ImageDraw.ImageDraw, t: float):
    """Digital scale showing 200g water -> x 0.86 -> 172g soy wax."""
    p1 = ease_out_cubic((t - 0.5) / 2.2)
    p2 = ease_out_cubic((t - 3.2) / 2.2)
    p3 = ease_out_cubic((t - 5.6) / 2.2)

    # Box 1: Water weight
    draw.rounded_rectangle((110, 230, 390, 480), radius=18, fill=BG_CARD, outline=WATER_BLUE, width=3)
    draw_centered(draw, "1. Weigh Water", 250, 255, FONT_SANS_MD, WATER_BLUE)
    w_val = int(200 * p1)
    draw_centered(draw, f"{w_val} g", 250, 325, FONT_MONO_LG, PAPER)
    draw_centered(draw, "Fill jar to rim line", 250, 415, FONT_SANS_SM, MUTED)

    # Multiply badge
    if p2 > 0.05:
        draw.rounded_rectangle((465, 305, 655, 405), radius=18, fill=RUST, outline=GOLD, width=3)
        draw_centered(draw, "× 0.86", 560, 330, FONT_MONO_LG, GLOW)

    # Box 2: Soy Wax Result
    draw.rounded_rectangle((730, 230, 1170, 480), radius=18, fill=BG_CARD, outline=GOLD, width=4 if p3 > 0.5 else 2)
    draw_centered(draw, "2. Exact Soy Wax Needed", 950, 255, FONT_SANS_MD, GOLD)
    wax_val = int(172 * p3)
    draw_centered(draw, f"{wax_val} g", 950, 325, FONT_MONO_LG, GLOW)
    draw_centered(draw, "Zero Waste • Weigh in Grams", 950, 415, FONT_SANS_SM, GREEN_OK)


def scene_04_wick_sizing(draw: ImageDraw.ImageDraw, t: float):
    """Three jars: Undersized (tunnel), Ideal (full melt pool), Oversized (soot)."""
    p = ease_in_out((t - 0.8) / 6.8)
    configs = [
        ("Too Small", "Tunneling", RED_WARN, 0.38, 0.65, 290, False),
        ("Ideal Wick (Best)", "Full Melt Pool", GREEN_OK, 0.94, 1.0, 640, False),
        ("Too Large", "Soot & Overheat", RED_WARN, 0.98, 1.55, 990, True),
    ]
    for title, sub, col, pool_ratio, flame_s, cx, soot in configs:
        # Jar
        draw.rounded_rectangle((cx - 105, 275, cx + 105, 495), radius=12, fill=BG_CARD, outline=col, width=3)
        # Solid wax base
        draw.rounded_rectangle((cx - 96, 330, cx + 96, 486), radius=6, fill=(225, 212, 188))
        # Animated melt pool width
        pw = int(92 * pool_ratio * p)
        ph = int(42 * p)
        if pw > 4:
            draw.rounded_rectangle((cx - pw, 330, cx + pw, 330 + ph), radius=6, fill=GOLD)
        # Wick
        draw.line((cx, 335, cx, 295), fill=(40, 28, 20), width=4)
        draw_flame(draw, cx, 286, flame_s * (0.7 + 0.3 * p), t)
        # Soot puffs for oversized
        if soot and p > 0.3:
            for k in range(3):
                sy = 230 - ((t * 40 + k * 24) % 65)
                draw.ellipse((cx - 12 + k * 7, sy - 10, cx + 12 + k * 7, sy + 10), fill=(70, 62, 58))
        draw_centered(draw, title, cx, 510, FONT_SANS_MD, col)
        draw_centered(draw, sub, cx, 540, FONT_SANS_SM, MUTED)


def scene_05_fragrance_load(draw: ImageDraw.ImageDraw, t: float):
    """Beaker filling to 8% fragrance oil + 2-minute gentle stir timer."""
    p = ease_in_out((t - 0.6) / 6.5)
    pct = lerp(0.0, 8.0, p)
    grams = lerp(0.0, 16.0, p)

    # Left: Wax + Oil Beaker
    cx = 410
    draw.rounded_rectangle((cx - 130, 220, cx + 130, 505), radius=16, fill=BG_CARD, outline=GOLD, width=3)
    draw.rounded_rectangle((cx - 120, 310, cx + 120, 495), radius=10, fill=(235, 216, 172))
    # Swirling amber oil ribbons
    for i in range(4):
        ang = t * 3.5 + i * 1.5
        rx = cx + math.cos(ang) * 65 * p
        ry = 390 + math.sin(ang) * 35
        draw.ellipse((rx - 18, ry - 10, rx + 18, ry + 10), fill=AMBER)
    # Pouring droplet stream from top
    if p < 0.85:
        draw.line((cx, 160, cx, 320), fill=GOLD, width=6)
    draw_centered(draw, "200 g Soy Wax", cx, 520, FONT_SANS_MD, PAPER)

    # Right: Live Gauge & 2-Minute Timer
    draw.rounded_rectangle((680, 210, 1140, 505), radius=18, fill=BG_CARD, outline=BORDER, width=3)
    draw_centered(draw, "Fragrance Load (6% – 10%)", 910, 235, FONT_SANS_MD, GOLD)
    draw_centered(draw, f"{pct:.1f}%  •  {grams:.1f} g", 910, 290, FONT_MONO_LG, GLOW)
    # Gauge bar
    draw.rounded_rectangle((725, 375, 1095, 405), radius=12, fill=BG_DARK, outline=BORDER, width=2)
    fill_w = int(366 * (pct / 10.0))
    if fill_w > 4:
        draw.rounded_rectangle((727, 377, 727 + fill_w, 403), radius=10, fill=GREEN_OK)
    stir_sec = int(lerp(0, 120, ease_in_out((t - 2.0) / 6.5)))
    draw_centered(draw, f"Gentle Stir Timer: {stir_sec // 60}:{stir_sec % 60:02d} / 2:00", 910, 440, FONT_SANS_MD, PAPER)


def scene_06_temperatures(draw: ImageDraw.ImageDraw, t: float):
    """Precision thermometer rising to 85°C (bind) then cooling to 57°C (pour)."""
    if t < 4.5:
        p = ease_in_out((t - 0.5) / 3.8)
        temp = lerp(25, 85, p)
        phase = "Phase 1: Melt & Bind Fragrance (85°C)"
        col = RUST
    else:
        p = ease_in_out((t - 4.8) / 3.8)
        temp = lerp(85, 57, p)
        phase = "Phase 2: Cool & Pour Smoothly (57°C)"
        col = GOLD

    # Thermometer on left
    tx = 310
    draw.rounded_rectangle((tx - 24, 185, tx + 24, 470), radius=24, fill=BG_CARD, outline=PAPER, width=3)
    draw.ellipse((tx - 46, 445, tx + 46, 535), fill=col, outline=PAPER, width=3)
    mercury_h = int(lerp(20, 260, (temp - 20) / 75.0))
    draw.rounded_rectangle((tx - 14, 465 - mercury_h, tx + 14, 475), radius=10, fill=col)

    # Milestones on right
    draw.text((440, 190), f"{temp:.0f}°C", font=FONT_MONO_LG, fill=GLOW)
    draw.text((440, 255), phase, font=FONT_HEAD_MD, fill=GOLD)

    milestones = [
        ("85°C (185°F)", "Add fragrance oil — molecules expand & bind", temp >= 80),
        ("57°C (135°F)", "Ideal soy pour temperature — prevents sinkholes", 54 <= temp <= 62 and t >= 4.5),
        ("22°C (72°F)", "Draft-free room for 24-hour curing set", False),
    ]
    for idx, (m_temp, m_desc, active) in enumerate(milestones):
        y = 325 + idx * 66
        draw.rounded_rectangle((440, y, 1140, y + 54), radius=10, fill=BG_CARD, outline=GOLD if active else BORDER, width=3 if active else 1)
        draw.text((462, y + 14), m_temp, font=FONT_SANS_MD, fill=GOLD if active else MUTED)
        draw.text((640, y + 15), m_desc, font=FONT_SANS_SM, fill=PAPER if active else MUTED)


def scene_07_pouring(draw: ImageDraw.ImageDraw, t: float):
    """Warmed glass jar receiving a steady center stream, leaving 1.2 cm headroom."""
    p = ease_in_out((t - 0.8) / 6.8)
    cx = W / 2
    # Warmed glass jar glow
    draw.rounded_rectangle((cx - 145, 255, cx + 145, 515), radius=18, fill=BG_CARD, outline=GOLD, width=4)
    # Wax level rising smoothly up to 1.2cm below rim
    wax_h = int(205 * p)
    if wax_h > 4:
        draw.rounded_rectangle((cx - 135, 505 - wax_h, cx + 135, 505), radius=10, fill=(242, 224, 184))
    # Center wick + wick bar across rim
    draw.rectangle((cx - 170, 242, cx + 170, 254), fill=MUTED)
    draw.line((cx, 505, cx, 248), fill=(70, 50, 35), width=4)
    # Pour stream
    if p < 0.95:
        draw.line((cx + 26, 155, cx + 12, 505 - wax_h), fill=GOLD, width=8)
    # Headroom annotation
    draw.line((cx + 165, 255, cx + 165, 300), fill=GREEN_OK, width=3)
    draw.text((cx + 185, 266), "1.2 cm Headroom", font=FONT_SANS_MD, fill=GREEN_OK)
    draw.text((130, 320), "Pre-Warmed Glass", font=FONT_SANS_MD, fill=GOLD)
    draw.text((130, 356), "Prevents Wet Spots", font=FONT_SANS_SM, fill=MUTED)


def scene_08_curing(draw: ImageDraw.ImageDraw, t: float):
    """14-day curing calendar filling + wick trimmed to 6 mm."""
    p = ease_in_out((t - 0.5) / 6.8)
    day = int(lerp(1, 14, p))

    # 14-day calendar grid on left
    draw.text((110, 170), f"Soy Wax Cure: Day {day} / 14", font=FONT_HEAD_MD, fill=GOLD)
    for d in range(14):
        col = d % 7
        row = d // 7
        x = 110 + col * 88
        y = 230 + row * 92
        done = (d + 1) <= day
        draw.rounded_rectangle((x, y, x + 76, y + 76), radius=10, fill=GOLD if done else BG_CARD, outline=GOLD if done else BORDER, width=2)
        draw_centered(draw, str(d + 1), x + 38, y + 24, FONT_SANS_MD, BG_DARK if done else MUTED)

    # Right: 6 mm wick trim visualizer
    cx = 970
    draw.rounded_rectangle((cx - 110, 340, cx + 110, 510), radius=14, fill=BG_CARD, outline=GOLD, width=3)
    draw.rounded_rectangle((cx - 100, 360, cx + 100, 500), radius=8, fill=(238, 222, 188))
    wick_h = int(lerp(90, 26, ease_in_out((t - 4.5) / 3.0)))
    draw.line((cx, 360, cx, 360 - wick_h), fill=(48, 32, 22), width=5)
    draw_centered(draw, "Trim to 6 mm (1/4 in)", cx, 215, FONT_SANS_MD, GLOW)
    if t > 7.2:
        draw_flame(draw, cx, 325, 0.9, t)


def scene_09_troubleshooting(draw: ImageDraw.ImageDraw, t: float):
    """Cross-section of sinkhole -> relief hole + heat gun smoothing top flat."""
    p_fix = ease_in_out((t - 3.0) / 4.5)
    cx = W / 2
    draw.rounded_rectangle((cx - 210, 265, cx + 210, 515), radius=16, fill=BG_CARD, outline=GOLD, width=3)
    # Wax body
    draw.rounded_rectangle((cx - 198, 330, cx + 198, 505), radius=8, fill=(236, 218, 180))
    # Sinkhole cavity shrinking smoothly to 0 as heat gun melts top
    hole_depth = int(68 * (1.0 - p_fix))
    if hole_depth > 2:
        draw.polygon([
            (cx - 58, 330),
            (cx, 330 + hole_depth),
            (cx + 58, 330),
        ], fill=BG_CARD)
    # Center wick
    draw.line((cx, 505, cx, 285), fill=(48, 32, 22), width=5)

    # Animated heat gun wave passing across top during fix phase
    if 2.2 < t < 8.2:
        gx = cx - 150 + 300 * math.sin(t * 2.2) * 0.5
        for r in (16, 30, 44):
            draw.arc((gx - r, 230, gx + r, 315), 20, 160, fill=GOLD, width=3)
        draw_centered(draw, "Low Heat Gun Pass — Leveling Surface", cx, 180, FONT_HEAD_MD, GOLD)
    elif t <= 2.2:
        draw_centered(draw, "Before: Sinkhole Near Wick", cx, 180, FONT_HEAD_MD, RED_WARN)
    else:
        draw_centered(draw, "After: Glass-Smooth Top (Fixed)", cx, 180, FONT_HEAD_MD, GREEN_OK)


def scene_10_safe_floral(draw: ImageDraw.ImageDraw, t: float):
    """Double-glass hurricane barrier keeping dried roses outside the 2 cm flame zone."""
    p = ease_in_out((t - 0.6) / 6.5)
    cx = W / 2
    # Outer glass
    draw.rounded_rectangle((cx - 210, 230, cx + 210, 515), radius=20, fill=BG_CARD, outline=WATER_BLUE, width=4)
    # Dried rose petals safely locked in outer gap
    petals = [(-175, 310), (-165, 420), (-180, 470), (165, 305), (175, 400), (162, 475)]
    for px, py in petals:
        draw.ellipse((cx + px - 18, py - 14, cx + px + 18, py + 14), fill=(196, 86, 98), outline=GOLD, width=1)
    # Inner burning glass barrier
    draw.rounded_rectangle((cx - 125, 255, cx + 125, 505), radius=14, fill=(44, 32, 22), outline=GREEN_OK, width=4)
    draw.rounded_rectangle((cx - 115, 330, cx + 115, 495), radius=8, fill=(242, 226, 192))
    draw.line((cx, 335, cx, 292), fill=(48, 32, 22), width=4)
    draw_flame(draw, cx, 282, 0.95 * (0.7 + 0.3 * p), t)

    # Annotations
    draw.text((110, 270), "Outer Botanical Gap", font=FONT_SANS_MD, fill=(232, 130, 140))
    draw.text((110, 302), "Locked in Clear Wax", font=FONT_SANS_SM, fill=MUTED)
    draw.text((900, 270), "Inner Glass Barrier", font=FONT_SANS_MD, fill=GREEN_OK)
    draw.text((900, 302), "2 cm+ Away From Flame", font=FONT_SANS_SM, fill=GOLD)


SCENES = {
    "01": scene_01_wax,
    "02": scene_02_double_boiler,
    "03": scene_03_formula,
    "04": scene_04_wick_sizing,
    "05": scene_05_fragrance_load,
    "06": scene_06_temperatures,
    "07": scene_07_pouring,
    "08": scene_08_curing,
    "09": scene_09_troubleshooting,
    "10": scene_10_safe_floral,
}


def render_lesson(lesson: dict, idx: int):
    code = lesson["code"]
    mp4_path = OUT_DIR / f"lesson-{code}.mp4"
    poster_path = OUT_DIR / f"lesson-{code}-poster.jpg"
    wav_path = OUT_DIR / f".tmp-lesson-{code}.wav"

    synthesize_audio(wav_path, idx)

    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-s", f"{W}x{H}",
        "-pix_fmt", "rgb24",
        "-r", str(FPS),
        "-i", "-",
        "-i", str(wav_path),
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "22",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "128k",
        "-movflags", "+faststart",
        "-shortest",
        str(mp4_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    scene_fn = SCENES[code]
    poster_frame_idx = int(FPS * 5.8)

    for f in range(TOTAL_FRAMES):
        t = f / FPS
        img = Image.new("RGB", (W, H), BG_DARK)
        draw = ImageDraw.Draw(img)

        draw_header_and_footer(draw, lesson, t)
        scene_fn(draw, t)

        # Diagonal golden wipe intro (0.0 -> 0.55s)
        if t < 0.55:
            wp = ease_out_cubic(t / 0.55)
            cut = int(lerp(-200, W + 300, wp))
            draw.polygon([(cut, 0), (W, 0), (W, H), (cut - 260, H)], fill=BG_DARK)
            draw.line((cut, 0, cut - 260, H), fill=GOLD, width=6)

        if f == poster_frame_idx:
            img.save(poster_path, quality=88)

        proc.stdin.write(img.tobytes())

    proc.stdin.close()
    stderr = proc.stderr.read().decode("utf-8", errors="ignore")
    ret = proc.wait()
    if wav_path.exists():
        wav_path.unlink()
    if ret != 0:
        raise RuntimeError(f"FFmpeg failed for lesson {code}: {stderr}")
    print(f"Rendered lesson-{code}.mp4 + poster ({mp4_path.stat().st_size // 1024} KB)")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    lessons = parse_lessons()
    target = sys.argv[1] if len(sys.argv) > 1 else None
    for idx, lesson in enumerate(lessons):
        if target and lesson["code"] != target:
            continue
        render_lesson(lesson, idx)


if __name__ == "__main__":
    main()
