#!/usr/bin/env python3
"""Generate a 1200x630 Open Graph image with dark HubVideo branding."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

OUTPUT_PATH = "/home/z/my-project/public/og-image.jpg"
W, H = 1200, 630

# Find good fonts
FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
]
REGULAR_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSans.ttf",
]


def load_font(candidates, size):
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


def make_gradient(w, h, c1, c2, c3):
    """Diagonal 3-stop gradient."""
    img = Image.new("RGB", (w, h), c1)
    px = img.load()
    for y in range(h):
        for x in range(w):
            t = (x / w + y / h) / 2
            if t < 0.5:
                k = t * 2
                r = int(c1[0] + (c2[0] - c1[0]) * k)
                g = int(c1[1] + (c2[1] - c1[1]) * k)
                b = int(c1[2] + (c2[2] - c1[2]) * k)
            else:
                k = (t - 0.5) * 2
                r = int(c2[0] + (c3[0] - c2[0]) * k)
                g = int(c2[1] + (c3[1] - c2[1]) * k)
                b = int(c2[2] + (c3[2] - c2[2]) * k)
            px[x, y] = (r, g, b)
    return img


def add_aurora_glow(img):
    """Add radial color glows like the landing page aurora."""
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Cyan glow top-left
    for r in range(400, 0, -8):
        alpha = int(70 * (1 - r / 400) ** 2)
        draw.ellipse(
            [-200 + (400 - r) // 2, -100 + (400 - r) // 2, 200 + (400 - r) // 2 + 400, 300 + (400 - r) // 2],
            fill=(56, 189, 248, alpha),
        )
    # Pink glow right-middle
    for r in range(450, 0, -8):
        alpha = int(70 * (1 - r / 450) ** 2)
        draw.ellipse(
            [800 - (450 - r) // 2, 200 - (450 - r) // 2, 1200 + (450 - r) // 2, 650 + (450 - r) // 2],
            fill=(236, 72, 153, alpha),
        )
    # Purple glow bottom-left
    for r in range(380, 0, -8):
        alpha = int(60 * (1 - r / 380) ** 2)
        draw.ellipse(
            [200 - (380 - r) // 2, 500 - (380 - r) // 2, 580 + (380 - r) // 2, 880 + (380 - r) // 2],
            fill=(139, 92, 246, alpha),
        )

    overlay = overlay.filter(ImageFilter.GaussianBlur(60))
    img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"))
    return img


def add_dark_overlay(img):
    """Apply the subtle dark overlay for legibility."""
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    # Vertical gradient overlay
    for y in range(img.size[1]):
        # top: 60% black, middle: 40%, bottom: 70%
        t = y / img.size[1]
        if t < 0.5:
            alpha = int(153 - (153 - 102) * (t / 0.5))  # 153 -> 102
        else:
            alpha = int(102 + (178 - 102) * ((t - 0.5) / 0.5))  # 102 -> 178
        draw.line([(0, y), (img.size[0], y)], fill=(0, 0, 0, alpha))
    img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"))
    return img


def add_play_icon(img, cx, cy, r):
    """Draw a glassmorphism play disc with triangle."""
    draw = ImageDraw.Draw(img)
    # Outer glow
    glow = Image.new("RGBA", img.size, (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse([cx - r - 30, cy - r - 30, cx + r + 30, cy + r + 30], fill=(255, 255, 255, 25))
    glow = glow.filter(ImageFilter.GaussianBlur(20))
    img.paste(Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB"))

    # Disc border (glass)
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 255, 255), width=2)
    # Inner darker fill (semi-transparent)
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    odraw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 255, 255, 30))
    img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"))

    # Inner ring
    draw.ellipse([cx - r + 12, cy - r + 12, cx + r - 12, cy + r - 12], outline=(255, 255, 255), width=1)

    # Play triangle (pointing right)
    tri = [
        (cx - r * 0.28, cy - r * 0.45),
        (cx - r * 0.28, cy + r * 0.45),
        (cx + r * 0.45, cy),
    ]
    draw.polygon(tri, fill=(255, 255, 255))


def main():
    # Base gradient: slate-950 -> indigo-950 -> purple-950
    base = make_gradient(
        W, H,
        (2, 6, 23),     # slate-950
        (30, 27, 75),   # indigo-950
        (59, 7, 100),   # purple-950
    )

    # Aurora glows
    base = add_aurora_glow(base)

    # Dark overlay (subtle, like the landing page)
    base = add_dark_overlay(base)

    # Play icon disc (left-aligned with text)
    play_cx, play_cy, play_r = 200, 315, 80
    add_play_icon(base, play_cx, play_cy, play_r)

    # Brand + headline text (right of play icon)
    draw = ImageDraw.Draw(base)

    # "HubVideo" brand at top
    brand_font = load_font(FONT_CANDIDATES, 36)
    draw.text((330, 200), "HubVideo", font=brand_font, fill=(255, 255, 255))

    # Tagline above main title
    tag_font = load_font(REGULAR_CANDIDATES, 24)
    draw.text((332, 250), "TRENDING • VIRAL • UNFORGETTABLE", font=tag_font, fill=(180, 190, 220))

    # Main headline: "Watch Full Video"
    headline_font = load_font(FONT_CANDIDATES, 92)
    draw.text((325, 295), "Watch Full Video", font=headline_font, fill=(255, 255, 255))

    # URL footer
    url_font = load_font(REGULAR_CANDIDATES, 28)
    draw.text((330, 410), "hubvideo.online", font=url_font, fill=(120, 180, 240))

    # LIVE badge top-right
    badge_x, badge_y = 1020, 50
    draw.rounded_rectangle(
        [badge_x - 70, badge_y, badge_x + 70, badge_y + 38],
        radius=19,
        outline=(239, 68, 68),
        width=2,
        fill=(0, 0, 0, 0),
    )
    # Pulsing red dot
    draw.ellipse([badge_x - 50, badge_y + 14, badge_x - 38, badge_y + 26], fill=(239, 68, 68))
    draw.text((badge_x - 30, badge_y + 10), "LIVE", font=load_font(FONT_CANDIDATES, 16), fill=(255, 255, 255))

    # Save with high quality
    base.save(OUTPUT_PATH, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"OG image saved: {OUTPUT_PATH}")
    print(f"Size: {base.size}")
    print(f"File size: {os.path.getsize(OUTPUT_PATH) // 1024} KB")


if __name__ == "__main__":
    main()
