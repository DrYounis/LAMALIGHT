#!/usr/bin/env python3
"""
Lamalight TikTok Portrait Motion-Graphics Pipeline (1080 x 1920, 9:16 -> FFmpeg)
--------------------------------------------------------------------------------
Draws each of the 10 candle-making lessons frame by frame in vertical 9:16
TikTok format (1080x1920, 25 fps), animating the exact physical mechanism that
explains the story, with native HarfBuzz RTL Arabic + English labels, diagonal
golden wipes, warm pentatonic chimes, and a closing TikTok Follow & DM Order CTA
for @lamalight (no phone number).

Outputs:
  public/videos/lesson-01.mp4 .. lesson-10.mp4
  public/videos/lesson-01-poster.jpg .. lesson-10-poster.jpg
"""

import math
import struct
import subprocess
import sys
import wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "videos"
BATCH_FILE = Path(__file__).resolve().parent / "batch_lessons.txt"

W, H = 1080, 1920
FPS = 25
DURATION = 10.0  # 0..7.8s animated lesson + 7.8..10.0s TikTok DM CTA end-card
TOTAL_FRAMES = int(FPS * DURATION)

# Brand Palette (Candlelight Espresso + Warm Paper + Brushed Gold)
BG_DARK = (22, 15, 10)
BG_CARD = (38, 27, 19)
PAPER = (244, 237, 224)
RUST = (163, 82, 34)
GOLD = (240, 178, 67)
AMBER = (214, 149, 43)
GLOW = (254, 241, 199)
MUTED = (185, 163, 133)
BORDER = (78, 57, 39)
GREEN_OK = (126, 196, 138)
RED_WARN = (224, 102, 84)
WATER_BLUE = (106, 168, 212)


def load_font(path: str, size: int):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


FONT_HEAD_XL = load_font("/System/Library/Fonts/Supplemental/Georgia Bold.ttf", 62)
FONT_HEAD_LG = load_font("/System/Library/Fonts/Supplemental/Georgia Bold.ttf", 48)
FONT_HEAD_MD = load_font("/System/Library/Fonts/Supplemental/Georgia Bold.ttf", 36)
FONT_SANS_LG = load_font("/System/Library/Fonts/Helvetica.ttc", 32)
FONT_SANS_MD = load_font("/System/Library/Fonts/Helvetica.ttc", 26)
FONT_SANS_SM = load_font("/System/Library/Fonts/Helvetica.ttc", 22)
FONT_MONO_XL = load_font("/System/Library/Fonts/Helvetica.ttc", 64)
FONT_AR_XL = load_font("/System/Library/Fonts/GeezaPro.ttc", 50)
FONT_AR_LG = load_font("/System/Library/Fonts/GeezaPro.ttc", 38)
FONT_AR_MD = load_font("/System/Library/Fonts/GeezaPro.ttc", 30)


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
    notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]
    root = notes[seed_idx % len(notes)]
    fifth = root * 1.5
    octave = root * 2.0
    chimes = [
        (0.2, root, 1.8, 0.14),
        (2.4, fifth, 2.0, 0.12),
        (5.2, octave, 2.2, 0.11),
        (7.8, octave, 2.0, 0.13),  # chime on TikTok CTA reveal
    ]

    with wave.open(str(wav_path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for i in range(n_samples):
            t = i / sr
            val = 0.025 * math.sin(2 * math.pi * (root / 2) * t) * math.sin(math.pi * t / DURATION)
            for start, freq, dur, amp in chimes:
                if start <= t <= start + dur:
                    dt = t - start
                    env = math.exp(-dt * 2.5) * min(1.0, dt / 0.02)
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


def draw_ar_centered(draw: ImageDraw.ImageDraw, text: str, cx: float, y: float, font, fill):
    bbox = draw.textbbox((0, 0), text, font=font, direction="rtl", language="ar")
    tw = bbox[2] - bbox[0]
    draw.text((cx - tw / 2, y), text, font=font, fill=fill, direction="rtl", language="ar")


def draw_flame(draw: ImageDraw.ImageDraw, cx: float, cy: float, scale: float, t: float):
    """Draw a gently flickering candlelight flame."""
    sway = math.sin(t * 7.0) * 4.5 * scale
    pulse = 1.0 + 0.06 * math.sin(t * 11.0)
    for r, col in [(62 * scale, (65, 42, 18)), (40 * scale, (118, 74, 24))]:
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    h = 46 * scale * pulse
    w = 17 * scale
    draw.polygon([
        (cx + sway, cy - h),
        (cx + w, cy - h * 0.2),
        (cx, cy + 10 * scale),
        (cx - w, cy - h * 0.2),
    ], fill=GOLD)
    draw.polygon([
        (cx + sway * 0.6, cy - h * 0.62),
        (cx + w * 0.48, cy - h * 0.15),
        (cx, cy + 5 * scale),
        (cx - w * 0.48, cy - h * 0.15),
    ], fill=GLOW)


def draw_frame_chrome(draw: ImageDraw.ImageDraw, lesson: dict, t: float):
    """TikTok-safe 9:16 studio framing with top header, bilingual captions & @lamalight handle."""
    draw.rectangle((40, 120, W - 40, H - 150), outline=BORDER, width=2)

    # Top pill: Lesson badge + Metric
    draw_centered(draw, f"LAMALIGHT ACADEMY  •  LESSON {lesson['code']}", W / 2, 152, FONT_SANS_SM, GOLD)

    metric = lesson["metric"]
    mb = draw.textbbox((0, 0), metric, font=FONT_SANS_MD)
    mw = mb[2] - mb[0] + 54
    draw.rounded_rectangle((W / 2 - mw / 2, 198, W / 2 + mw / 2, 248), radius=24, fill=BG_CARD, outline=GOLD, width=2)
    draw_centered(draw, metric, W / 2, 208, FONT_SANS_MD, GLOW)

    # Main Bilingual Titles
    draw_centered(draw, lesson["en_title"], W / 2, 278, FONT_HEAD_LG, PAPER)
    draw_ar_centered(draw, lesson["ar_title"], W / 2, 344, FONT_AR_LG, GOLD)
    draw.line((88, 412, W - 88, 412), fill=BORDER, width=2)

    # Bottom Caption + Persistent TikTok CTA strip (above TikTok UI overlay zone)
    draw.rounded_rectangle((64, 1445, W - 64, 1730), radius=22, fill=(32, 22, 15), outline=BORDER, width=2)
    draw_centered(draw, lesson["en_sub"], W / 2, 1474, FONT_SANS_MD, PAPER)
    draw_ar_centered(draw, lesson["ar_sub"], W / 2, 1524, FONT_AR_MD, GOLD)

    draw.line((120, 1592, W - 120, 1592), fill=BORDER, width=1)
    draw_centered(draw, "Follow @lamalight  •  Order via TikTok DM", W / 2, 1612, FONT_SANS_MD, GLOW)
    draw_ar_centered(draw, "تابعي حسابنا على تيك توك واطلبي عبر الرسائل", W / 2, 1656, FONT_AR_MD, AMBER)

    # Progress bar
    prog = clamp(t / DURATION)
    draw.rectangle((42, H - 156, 42 + (W - 84) * prog, H - 150), fill=GOLD)


def draw_tiktok_cta_endcard(draw: ImageDraw.ImageDraw, t: float):
    """Closing 2.2s TikTok Follow & DM Order CTA overlay (no phone number)."""
    p = ease_out_cubic((t - 7.8) / 0.55)
    # Full dark candlelight backdrop inside frame
    draw.rectangle((42, 122, W - 42, H - 152), fill=BG_DARK)

    # Warm glowing candle flame in upper center
    draw_flame(draw, W / 2, 620, 2.3 * p, t)

    # Brand mark & CTA
    draw_centered(draw, "LAMALIGHT", W / 2, 770, FONT_HEAD_XL, GOLD)
    draw_centered(draw, "Handcrafted Soy Wax Candles", W / 2, 855, FONT_SANS_LG, MUTED)

    # Highlighted TikTok Handle Pill
    pill_w = int(680 * p)
    if pill_w > 40:
        draw.rounded_rectangle(
            (W / 2 - pill_w / 2, 960, W / 2 + pill_w / 2, 1085),
            radius=62,
            fill=GOLD,
            outline=GLOW,
            width=4,
        )
    if p > 0.45:
        draw_centered(draw, "TikTok: @lamalight", W / 2, 992, FONT_HEAD_LG, (46, 22, 8))

    # Bilingual Order via DM CTA (no phone number!)
    draw_centered(draw, "Follow & Message Us on TikTok to Order", W / 2, 1155, FONT_SANS_LG, PAPER)
    draw_ar_centered(draw, "تابعي حسابنا على تيك توك واطلبي عبر الرسائل", W / 2, 1225, FONT_AR_LG, GOLD)
    draw_ar_centered(draw, "شحن لجميع مناطق المملكة العربية السعودية", W / 2, 1300, FONT_AR_MD, MUTED)


# ========================================================================
# 10 Portrait (1080 x 1920) Visual Story Scenes — Center Stage y = 440..1400
# ========================================================================

def scene_01_wax(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.6) / 6.2)
    temp = lerp(25, 68, p)
    draw_centered(draw, f"Heat: {temp:.0f}°C", W / 2, 465, FONT_HEAD_LG, GLOW)

    waxes = [
        ("Coconut", "40-45°C", 42, (238, 232, 220), 215),
        ("Soy (Best)", "49-55°C", 52, GOLD, 540),
        ("Beeswax", "62-64°C", 63, (212, 142, 48), 865),
    ]
    for name, rng, melt_c, col, cx in waxes:
        draw.rounded_rectangle((cx - 120, 590, cx + 120, 1210), radius=20, fill=BG_CARD, outline=GOLD if "Soy" in name else BORDER, width=4)
        melt_frac = clamp((temp - (melt_c - 6)) / 12.0)
        liq_h = int(460 * melt_frac)
        if liq_h > 6:
            draw.rounded_rectangle((cx - 108, 1198 - liq_h, cx + 108, 1198), radius=12, fill=col)
        flake_count = int(12 * (1.0 - melt_frac))
        for k in range(flake_count):
            fx = cx - 80 + (k % 3) * 56
            fy = 1140 - (k // 3) * 54 - liq_h * 0.45
            draw.rounded_rectangle((fx, fy, fx + 38, fy + 24), radius=6, fill=PAPER, outline=BORDER)
        draw_centered(draw, name, cx, 1240, FONT_SANS_LG, GLOW if "Soy" in name else PAPER)
        draw_centered(draw, rng, cx, 1290, FONT_SANS_MD, GOLD)


def scene_02_double_boiler(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.6) / 6.4)
    cx = W / 2
    draw_centered(draw, f"Wax Temp: {lerp(28, 85, p):.0f}°C  •  No Direct Flame", cx, 470, FONT_HEAD_MD, GOLD)

    # Outer pot
    draw.rounded_rectangle((cx - 330, 660, cx + 330, 1210), radius=34, fill=BG_CARD, outline=MUTED, width=5)
    # Simmering water
    draw.rounded_rectangle((cx - 318, 920, cx + 318, 1198), radius=22, fill=(46, 86, 118))
    for b in range(12):
        bx = cx - 265 + b * 48
        by = 1180 - ((t * 75 + b * 31) % 230)
        draw.ellipse((bx - 9, by - 9, bx + 9, by + 9), outline=WATER_BLUE, width=3)
    # Inner stainless pitcher
    draw.rounded_rectangle((cx - 180, 560, cx + 180, 1080), radius=20, fill=(64, 54, 46), outline=PAPER, width=4)
    wax_h = int(lerp(80, 360, p))
    draw.rounded_rectangle((cx - 166, 1066 - wax_h, cx + 166, 1066), radius=12, fill=GOLD)
    for ax in (cx - 235, cx + 235):
        ay = 1040 - (t * 48 % 70)
        draw.line((ax, ay + 44, ax, ay), fill=AMBER, width=6)
        draw.polygon([(ax, ay - 14), (ax - 12, ay + 6), (ax + 12, ay + 6)], fill=AMBER)

    draw_centered(draw, "Stainless Pitcher in Simmering Water Bath", cx, 1260, FONT_SANS_LG, PAPER)
    draw_centered(draw, "Gentle Indirect Heat Prevents Scorching", cx, 1312, FONT_SANS_MD, GREEN_OK)


def scene_03_formula(draw: ImageDraw.ImageDraw, t: float):
    p1 = ease_out_cubic((t - 0.4) / 2.0)
    p2 = ease_out_cubic((t - 2.6) / 1.8)
    p3 = ease_out_cubic((t - 4.6) / 2.2)
    cx = W / 2

    # Card 1: Water weight
    draw.rounded_rectangle((140, 480, W - 140, 760), radius=26, fill=BG_CARD, outline=WATER_BLUE, width=4)
    draw_centered(draw, "1. Fill Empty Jar with Water", cx, 515, FONT_SANS_LG, WATER_BLUE)
    draw_centered(draw, f"{int(200 * p1)} g", cx, 585, FONT_MONO_XL, PAPER)
    draw_centered(draw, "Weigh on digital scale (Tare = 0 g)", cx, 690, FONT_SANS_MD, MUTED)

    # Multiply Pill
    if p2 > 0.05:
        draw.rounded_rectangle((cx - 170, 815, cx + 170, 945), radius=34, fill=RUST, outline=GOLD, width=4)
        draw_centered(draw, "× 0.86", cx, 845, FONT_MONO_XL, GLOW)

    # Card 2: Exact Soy Wax
    draw.rounded_rectangle((140, 1005, W - 140, 1320), radius=26, fill=BG_CARD, outline=GOLD, width=5 if p3 > 0.5 else 2)
    draw_centered(draw, "2. Exact Soy Wax Flakes Needed", cx, 1045, FONT_SANS_LG, GOLD)
    draw_centered(draw, f"{int(172 * p3)} g", cx, 1120, FONT_MONO_XL, GLOW)
    draw_centered(draw, "Zero Waste • Always Weigh in Grams", cx, 1235, FONT_SANS_MD, GREEN_OK)


def scene_04_wick_sizing(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.6) / 6.2)
    configs = [
        ("Too Small", "Tunneling", RED_WARN, 0.36, 0.7, 215, False),
        ("Ideal (Best)", "Full Melt Pool", GREEN_OK, 0.94, 1.15, 540, False),
        ("Too Large", "Soot & Smoke", RED_WARN, 0.98, 1.65, 865, True),
    ]
    for title, sub, col, pool_ratio, flame_s, cx, soot in configs:
        draw.rounded_rectangle((cx - 130, 740, cx + 130, 1130), radius=18, fill=BG_CARD, outline=col, width=4)
        draw.rounded_rectangle((cx - 118, 825, cx + 118, 1118), radius=10, fill=(225, 212, 188))
        pw = int(112 * pool_ratio * p)
        ph = int(68 * p)
        if pw > 4:
            draw.rounded_rectangle((cx - pw, 825, cx + pw, 825 + ph), radius=8, fill=GOLD)
        draw.line((cx, 830, cx, 770), fill=(40, 28, 20), width=5)
        draw_flame(draw, cx, 754, flame_s * (0.7 + 0.3 * p), t)
        if soot and p > 0.3:
            for k in range(3):
                sy = 655 - ((t * 50 + k * 34) % 90)
                draw.ellipse((cx - 16 + k * 9, sy - 14, cx + 16 + k * 9, sy + 14), fill=(76, 68, 62))
        draw_centered(draw, title, cx, 1165, FONT_SANS_LG, col)
        draw_centered(draw, sub, cx, 1215, FONT_SANS_MD, MUTED)

    draw_centered(draw, "Match Wick Size to Inner Jar Diameter", W / 2, 500, FONT_HEAD_MD, PAPER)


def scene_05_fragrance_load(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.5) / 6.0)
    pct = lerp(0.0, 8.0, p)
    grams = lerp(0.0, 16.0, p)
    cx = W / 2

    # Top: Beaker
    draw.rounded_rectangle((cx - 210, 495, cx + 210, 915), radius=24, fill=BG_CARD, outline=GOLD, width=4)
    draw.rounded_rectangle((cx - 196, 635, cx + 196, 900), radius=14, fill=(235, 216, 172))
    for i in range(4):
        ang = t * 3.8 + i * 1.55
        rx = cx + math.cos(ang) * 105 * p
        ry = 760 + math.sin(ang) * 55
        draw.ellipse((rx - 26, ry - 14, rx + 26, ry + 14), fill=AMBER)
    if p < 0.85:
        draw.line((cx, 430, cx, 645), fill=GOLD, width=10)
    draw_centered(draw, "200 g Soy Wax + 8% Fragrance Oil", cx, 940, FONT_SANS_MD, MUTED)

    # Bottom: Gauge + Timer Card
    draw.rounded_rectangle((110, 1005, W - 110, 1365), radius=24, fill=BG_CARD, outline=BORDER, width=3)
    draw_centered(draw, "Safe Soy Fragrance Load (6% - 10%)", cx, 1035, FONT_SANS_MD, GOLD)
    draw_centered(draw, f"{pct:.1f}%  •  {grams:.1f} g", cx, 1095, FONT_MONO_XL, GLOW)
    draw.rounded_rectangle((165, 1200, W - 165, 1244), radius=18, fill=BG_DARK, outline=BORDER, width=2)
    fill_w = int((W - 336) * (pct / 10.0))
    if fill_w > 6:
        draw.rounded_rectangle((168, 1203, 168 + fill_w, 1241), radius=14, fill=GREEN_OK)
    stir_sec = int(lerp(0, 120, ease_in_out((t - 1.6) / 5.6)))
    draw_centered(draw, f"Gentle Stir Timer: {stir_sec // 60}:{stir_sec % 60:02d} / 2:00", cx, 1280, FONT_SANS_LG, PAPER)


def scene_06_temperatures(draw: ImageDraw.ImageDraw, t: float):
    if t < 4.0:
        p = ease_in_out((t - 0.4) / 3.4)
        temp = lerp(25, 85, p)
        phase = "1. Melt & Bind Fragrance (85°C)"
        col = RUST
    else:
        p = ease_in_out((t - 4.2) / 3.2)
        temp = lerp(85, 57, p)
        phase = "2. Cool & Pour Smoothly (57°C)"
        col = GOLD

    # Thermometer on left
    tx = 220
    draw.rounded_rectangle((tx - 32, 480, tx + 32, 910), radius=32, fill=BG_CARD, outline=PAPER, width=4)
    draw.ellipse((tx - 62, 875, tx + 62, 995), fill=col, outline=PAPER, width=4)
    mercury_h = int(lerp(30, 390, (temp - 20) / 75.0))
    draw.rounded_rectangle((tx - 18, 900 - mercury_h, tx + 18, 915), radius=12, fill=col)

    # Big Readout on right
    draw.text((350, 560), f"{temp:.0f}°C", font=FONT_MONO_XL, fill=GLOW)
    draw.text((350, 665), phase, font=FONT_HEAD_MD, fill=GOLD)

    milestones = [
        ("85°C (185°F)", "Add oil — wax molecules bind", temp >= 80),
        ("57°C (135°F)", "Ideal soy pour — glossy top", 54 <= temp <= 62 and t >= 4.0),
        ("22°C (72°F)", "Calm draft-free 24h cooling", False),
    ]
    for idx, (m_temp, m_desc, active) in enumerate(milestones):
        y = 1045 + idx * 112
        draw.rounded_rectangle((95, y, W - 95, y + 88), radius=16, fill=BG_CARD, outline=GOLD if active else BORDER, width=4 if active else 2)
        draw.text((130, y + 24), m_temp, font=FONT_SANS_LG, fill=GOLD if active else MUTED)
        draw.text((395, y + 27), m_desc, font=FONT_SANS_MD, fill=PAPER if active else MUTED)


def scene_07_pouring(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.6) / 6.2)
    cx = W / 2
    draw_centered(draw, "Pre-Warm Glass • Pour Slowly Down Center", cx, 470, FONT_HEAD_MD, GOLD)

    draw.rounded_rectangle((cx - 210, 640, cx + 210, 1180), radius=26, fill=BG_CARD, outline=GOLD, width=5)
    wax_h = int(430 * p)
    if wax_h > 6:
        draw.rounded_rectangle((cx - 196, 1166 - wax_h, cx + 196, 1166), radius=14, fill=(242, 224, 184))
    draw.rectangle((cx - 255, 622, cx + 255, 640), fill=MUTED)
    draw.line((cx, 1166, cx, 630), fill=(70, 50, 35), width=6)
    if p < 0.95:
        draw.line((cx + 38, 535, cx + 16, 1166 - wax_h), fill=GOLD, width=12)

    draw_centered(draw, "Leave 1.2 cm Headroom Below Rim", cx, 1235, FONT_SANS_LG, GREEN_OK)
    draw_centered(draw, "Cool 24 Hours on Wood (Not Cold Marble)", cx, 1295, FONT_SANS_MD, MUTED)


def scene_08_curing(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.4) / 6.0)
    day = int(lerp(1, 14, p))
    cx = W / 2

    draw_centered(draw, f"Soy Wax Cure: Day {day} / 14", cx, 465, FONT_HEAD_LG, GOLD)
    for d in range(14):
        col = d % 7
        row = d // 7
        x = 128 + col * 120
        y = 560 + row * 124
        done = (d + 1) <= day
        draw.rounded_rectangle((x, y, x + 104, y + 104), radius=16, fill=GOLD if done else BG_CARD, outline=GOLD if done else BORDER, width=3)
        draw_centered(draw, str(d + 1), x + 52, y + 32, FONT_SANS_LG, BG_DARK if done else MUTED)

    # Bottom: 6 mm wick trim visualizer
    draw.rounded_rectangle((cx - 190, 1020, cx + 190, 1280), radius=20, fill=BG_CARD, outline=GOLD, width=4)
    draw.rounded_rectangle((cx - 176, 1055, cx + 176, 1266), radius=12, fill=(238, 222, 188))
    wick_h = int(lerp(120, 38, ease_in_out((t - 3.8) / 2.8)))
    draw.line((cx, 1055, cx, 1055 - wick_h), fill=(48, 32, 22), width=7)
    if t > 6.4:
        draw_flame(draw, cx, 1002, 1.1, t)
    draw_centered(draw, "Trim Wick to 6 mm (1/4 in) Before Lighting", cx, 1320, FONT_SANS_LG, GLOW)


def scene_09_troubleshooting(draw: ImageDraw.ImageDraw, t: float):
    p_fix = ease_in_out((t - 2.6) / 4.2)
    cx = W / 2

    if t <= 2.2:
        draw_centered(draw, "Before: Sinkhole Near Wick", cx, 480, FONT_HEAD_LG, RED_WARN)
    elif t < 6.8:
        draw_centered(draw, "Low Heat Gun Pass — Leveling Wax", cx, 480, FONT_HEAD_MD, GOLD)
    else:
        draw_centered(draw, "After: Glass-Smooth Top (Fixed)", cx, 480, FONT_HEAD_LG, GREEN_OK)

    draw.rounded_rectangle((cx - 290, 700, cx + 290, 1210), radius=24, fill=BG_CARD, outline=GOLD, width=4)
    draw.rounded_rectangle((cx - 274, 830, cx + 274, 1196), radius=14, fill=(236, 218, 180))
    hole_depth = int(115 * (1.0 - p_fix))
    if hole_depth > 3:
        draw.polygon([(cx - 88, 830), (cx, 830 + hole_depth), (cx + 88, 830)], fill=BG_CARD)
    draw.line((cx, 1196, cx, 750), fill=(48, 32, 22), width=7)

    if 2.2 < t < 7.0:
        gx = cx + 210 * math.sin(t * 2.5)
        for r in (26, 48, 70):
            draw.arc((gx - r, 620, gx + r, 760), 20, 160, fill=GOLD, width=4)

    draw_centered(draw, "Poke Relief Hole + Gentle Heat Gun Pass", cx, 1275, FONT_SANS_LG, PAPER)


def scene_10_safe_floral(draw: ImageDraw.ImageDraw, t: float):
    p = ease_in_out((t - 0.5) / 6.0)
    cx = W / 2
    draw_centered(draw, "Double-Glass Hurricane Technique", cx, 470, FONT_HEAD_MD, GOLD)

    # Outer glass
    draw.rounded_rectangle((cx - 300, 620, cx + 300, 1190), radius=28, fill=BG_CARD, outline=WATER_BLUE, width=5)
    petals = [(-245, 760), (-235, 930), (-250, 1080), (245, 750), (250, 920), (235, 1085)]
    for px, py in petals:
        draw.ellipse((cx + px - 28, py - 22, cx + px + 28, py + 22), fill=(196, 86, 98), outline=GOLD, width=2)

    # Inner burning glass barrier
    draw.rounded_rectangle((cx - 175, 670, cx + 175, 1170), radius=20, fill=(44, 32, 22), outline=GREEN_OK, width=5)
    draw.rounded_rectangle((cx - 160, 825, cx + 160, 1155), radius=12, fill=(242, 226, 192))
    draw.line((cx, 830, cx, 760), fill=(48, 32, 22), width=6)
    draw_flame(draw, cx, 744, 1.3 * (0.7 + 0.3 * p), t)

    draw_centered(draw, "Outer Gap: Dried Roses Locked in Clear Wax", cx, 1245, FONT_SANS_MD, (232, 130, 140))
    draw_centered(draw, "Inner Glass Barrier: 2 cm+ Away From Flame", cx, 1298, FONT_SANS_MD, GREEN_OK)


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
    poster_frame_idx = int(FPS * 5.2)

    for f in range(TOTAL_FRAMES):
        t = f / FPS
        img = Image.new("RGB", (W, H), BG_DARK)
        draw = ImageDraw.Draw(img)

        if t < 7.8:
            draw_frame_chrome(draw, lesson, t)
            scene_fn(draw, t)
        else:
            draw_frame_chrome(draw, lesson, t)
            draw_tiktok_cta_endcard(draw, t)

        # Diagonal golden wipe intro (0.0 -> 0.55s)
        if t < 0.55:
            wp = ease_out_cubic(t / 0.55)
            cut = int(lerp(-250, H + 350, wp))
            draw.polygon([(0, cut), (W, cut - 220), (W, H), (0, H)], fill=BG_DARK)
            draw.line((0, cut, W, cut - 220), fill=GOLD, width=8)

        if f == poster_frame_idx:
            img.save(poster_path, quality=86)

        proc.stdin.write(img.tobytes())

    proc.stdin.close()
    stderr = proc.stderr.read().decode("utf-8", errors="ignore")
    ret = proc.wait()
    if wav_path.exists():
        wav_path.unlink()
    if ret != 0:
        raise RuntimeError(f"FFmpeg failed for lesson {code}: {stderr}")
    print(f"Rendered TikTok 9:16 lesson-{code}.mp4 + poster ({mp4_path.stat().st_size // 1024} KB)")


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
