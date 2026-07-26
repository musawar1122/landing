#!/usr/bin/env python3
"""Generate favicons: favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png"""
from PIL import Image, ImageDraw, ImageFilter
import os

OUT_DIR = "/home/z/my-project/public"

def load_font(size, bold=True):
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf" if bold else "/usr/share/fonts/truetype/freefont/FreeSans.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def make_base_icon(size):
    """Create a HubVideo favicon: dark gradient rounded square with a play triangle."""
    # 4x supersample for crisp edges
    S = size * 4
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Gradient background (slate-950 -> purple-950)
    for y in range(S):
        t = y / S
        r = int(2 + (59 - 2) * t)
        g = int(6 + (7 - 6) * t)
        b = int(23 + (100 - 23) * t)
        draw.line([(0, y), (S, y)], fill=(r, g, b, 255))

    # Rounded square mask
    radius = int(S * 0.22)
    mask = Image.new("L", (S, S), 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.rounded_rectangle([0, 0, S, S], radius=radius, fill=255)
    img.putalpha(mask)

    # Aurora glow accents
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse([-S//4, -S//4, S//2, S//2], fill=(56, 189, 248, 80))
    gdraw.ellipse([S//2, S//2, S + S//4, S + S//4], fill=(236, 72, 153, 80))
    glow = glow.filter(ImageFilter.GaussianBlur(S // 6))
    img = Image.alpha_composite(img, glow)

    # White play triangle (centered, slightly right)
    cx, cy = S // 2, S // 2
    r = int(S * 0.30)
    tri = [
        (cx - r * 0.35, cy - r * 0.55),
        (cx - r * 0.35, cy + r * 0.55),
        (cx + r * 0.55, cy),
    ]
    draw = ImageDraw.Draw(img)
    # Triangle drop shadow
    shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow)
    sdraw.polygon([(p[0]+2, p[1]+4) for p in tri], fill=(0, 0, 0, 120))
    shadow = shadow.filter(ImageFilter.GaussianBlur(3))
    img = Image.alpha_composite(img, shadow)
    draw = ImageDraw.Draw(img)
    draw.polygon(tri, fill=(255, 255, 255, 255))

    # Downsample with LANCZOS for crisp edges
    return img.resize((size, size), Image.LANCZOS)


def main():
    sizes = {
        "favicon-16x16.png": 16,
        "favicon-32x32.png": 32,
        "apple-touch-icon.png": 180,
    }
    for name, sz in sizes.items():
        path = os.path.join(OUT_DIR, name)
        icon = make_base_icon(sz)
        icon.save(path, "PNG", optimize=True)
        print(f"Saved {path} ({sz}x{sz}, {os.path.getsize(path)} bytes)")

    # Generate favicon.ico with multiple sizes embedded (16, 32, 48)
    ico_path = os.path.join(OUT_DIR, "favicon.ico")
    ico_sizes = [16, 32, 48]
    images = [make_base_icon(s) for s in ico_sizes]
    images[0].save(ico_path, format="ICO", sizes=[(s, s) for s in ico_sizes], append_images=images[1:])
    print(f"Saved {ico_path} ({os.path.getsize(ico_path)} bytes)")


if __name__ == "__main__":
    main()
