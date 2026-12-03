import os
from PIL import Image, ImageDraw

ICON_PATH = r"C:\Users\ADMIN\.gemini\antigravity-ide\brain\3f9ad0c6-278e-4dfb-ac6b-3c91c70984dc\arrow_escape_icon_1790737026444.jpg"
SPLASH_PATH = r"C:\Users\ADMIN\.gemini\antigravity-ide\brain\3f9ad0c6-278e-4dfb-ac6b-3c91c70984dc\arrow_escape_splash_1790737126267.jpg"

icon_img = Image.open(ICON_PATH).convert("RGBA")
splash_img = Image.open(SPLASH_PATH).convert("RGBA")

def make_circle(img):
    mask = Image.new('L', img.size, 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0) + img.size, fill=255)
    output = img.copy()
    output.putalpha(mask)
    return output

def make_foreground(img, target_size):
    # Adaptive icon foreground is target_size x target_size, with content in center ~66%
    fg = Image.new('RGBA', (target_size, target_size), (0, 0, 0, 0))
    inner_size = int(target_size * 0.72)
    resized = img.resize((inner_size, inner_size), Image.Resampling.LANCZOS)
    offset = (target_size - inner_size) // 2
    fg.paste(resized, (offset, offset), resized if resized.mode == 'RGBA' else None)
    return fg

# 1. iOS AppIcon
ios_icon_dir = r"c:\work\ArrowsOutEscapePuzzle\ios\App\App\Assets.xcassets\AppIcon.appiconset"
os.makedirs(ios_icon_dir, exist_ok=True)
ios_icon = icon_img.resize((1024, 1024), Image.Resampling.LANCZOS)
ios_icon.save(os.path.join(ios_icon_dir, "AppIcon-512@2x.png"), "PNG")
print("Saved iOS AppIcon 1024x1024")

# 2. iOS Splash
ios_splash_dir = r"c:\work\ArrowsOutEscapePuzzle\ios\App\App\Assets.xcassets\Splash.imageset"
os.makedirs(ios_splash_dir, exist_ok=True)
# Create 2732x2732 square splash with cream background and splash graphic fitted in center
ios_splash = Image.new('RGBA', (2732, 2732), (251, 246, 235, 255))
# Aspect ratio of splash_img is 9:16. Let's scale it so height is 2732
sw, sh = splash_img.size
target_h = 2732
target_w = int(sw * (target_h / sh))
scaled_splash = splash_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
offset_x = (2732 - target_w) // 2
ios_splash.paste(scaled_splash, (offset_x, 0))

for name in ["splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"]:
    ios_splash.save(os.path.join(ios_splash_dir, name), "PNG")
print("Saved iOS Splash 2732x2732")

# 3. Android mipmaps
android_res = r"c:\work\ArrowsOutEscapePuzzle\android\app\src\main\res"
densities = {
    "mipmap-mdpi": (48, 108),
    "mipmap-hdpi": (72, 162),
    "mipmap-xhdpi": (96, 216),
    "mipmap-xxhdpi": (144, 324),
    "mipmap-xxxhdpi": (192, 432),
}

for folder, (icon_sz, fg_sz) in densities.items():
    dir_path = os.path.join(android_res, folder)
    os.makedirs(dir_path, exist_ok=True)
    
    # Square / normal launcher
    ic = icon_img.resize((icon_sz, icon_sz), Image.Resampling.LANCZOS)
    ic.save(os.path.join(dir_path, "ic_launcher.png"), "PNG")
    
    # Round launcher
    ic_round = make_circle(ic)
    ic_round.save(os.path.join(dir_path, "ic_launcher_round.png"), "PNG")
    
    # Adaptive foreground
    ic_fg = make_foreground(icon_img, fg_sz)
    ic_fg.save(os.path.join(dir_path, "ic_launcher_foreground.png"), "PNG")
    print(f"Saved Android {folder} ({icon_sz}x{icon_sz}, fg {fg_sz}x{fg_sz})")

# 4. Android splash screens
android_splashes = {
    "drawable": (480, 800),
    "drawable-port-mdpi": (320, 480),
    "drawable-port-hdpi": (480, 800),
    "drawable-port-xhdpi": (720, 1280),
    "drawable-port-xxhdpi": (960, 1600),
    "drawable-port-xxxhdpi": (1280, 1920),
}

for folder, (w, h) in android_splashes.items():
    dir_path = os.path.join(android_res, folder)
    os.makedirs(dir_path, exist_ok=True)
    # Fit splash to w, h
    sp = splash_img.resize((w, h), Image.Resampling.LANCZOS)
    sp.save(os.path.join(dir_path, "splash.png"), "PNG")
    print(f"Saved Android splash {folder} ({w}x{h})")

# Landscape splashes (contain centered)
android_land = {
    "drawable-land-mdpi": (480, 320),
    "drawable-land-hdpi": (800, 480),
    "drawable-land-xhdpi": (1280, 720),
    "drawable-land-xxhdpi": (1600, 960),
    "drawable-land-xxxhdpi": (1920, 1280),
}
for folder, (w, h) in android_land.items():
    dir_path = os.path.join(android_res, folder)
    os.makedirs(dir_path, exist_ok=True)
    land = Image.new('RGBA', (w, h), (251, 246, 235, 255))
    target_h = h
    target_w = int(splash_img.width * (target_h / splash_img.height))
    scaled = splash_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    land.paste(scaled, ((w - target_w) // 2, 0))
    land.save(os.path.join(dir_path, "splash.png"), "PNG")
    print(f"Saved Android landscape splash {folder} ({w}x{h})")

# 5. Public icons for web/PWA
public_dir = r"c:\work\ArrowsOutEscapePuzzle\public"
os.makedirs(public_dir, exist_ok=True)
icon_img.resize((192, 192), Image.Resampling.LANCZOS).save(os.path.join(public_dir, "icon-192.png"), "PNG")
icon_img.resize((512, 512), Image.Resampling.LANCZOS).save(os.path.join(public_dir, "icon-512.png"), "PNG")
icon_img.resize((180, 180), Image.Resampling.LANCZOS).save(os.path.join(public_dir, "apple-touch-icon.png"), "PNG")
icon_img.resize((64, 64), Image.Resampling.LANCZOS).save(os.path.join(public_dir, "favicon.png"), "PNG")
print("Saved Web/PWA public icons")
