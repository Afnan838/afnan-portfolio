import os
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
from rembg import remove, new_session

input_path = "public/AFU_STUDIO.jpg"
output_cutout = "public/afu-cutout.png"
output_afu = "public/afu.png"
output_depth = "public/afu-depth.png"
output_profile = "public/profile-photo.jpg"

print("1. Loading new studio portrait...")
img = Image.open(input_path).convert("RGB")
w, h = img.size
print(f"Original size: {w}x{h}")

print("2. Removing background using rembg...")
session = new_session("u2netp")
cutout = remove(img, session=session)
print("Background removed cleanly!")

# Find subject bounding box
alpha = np.array(cutout.split()[-1])
non_zero = np.argwhere(alpha > 35)

y_min, x_min = non_zero.min(axis=0)
y_max, x_max = non_zero.max(axis=0)
print(f"Subject bounding box: y=[{y_min}, {y_max}], x=[{x_min}, {x_max}]")

# Crop framing: from top of head to the bottom of the jacket
crop_top = max(0, y_min - int(h * 0.02))
crop_bottom = min(h, y_max - int(h * 0.04)) # crop right below jacket bottom
crop_left = max(0, x_min - int(w * 0.02))
crop_right = min(w, x_max + int(w * 0.02))

cropped = cutout.crop((crop_left, crop_top, crop_right, crop_bottom))
cw, ch = cropped.size
print(f"Cropped studio portrait size: {cw}x{ch}")

# 3. Premium Enhancement: Rich contrast, crisp fabric texture, warm skin tones
rgb_cropped = cropped.convert("RGB")
alpha_channel = cropped.split()[-1]

# Subtle contrast & sharpness boost
enhancer = ImageEnhance.Contrast(rgb_cropped)
enhanced = enhancer.enhance(1.08)
enhancer = ImageEnhance.Sharpness(enhanced)
enhanced = enhancer.enhance(1.22)
enhancer = ImageEnhance.Color(enhanced)
enhanced = enhancer.enhance(1.06)

final_portrait = Image.merge("RGBA", (*enhanced.split(), alpha_channel))

# Smoothly fade bottom edges so the half-body merges seamlessly into the canvas
final_np = np.array(final_portrait)
fade_height = int(ch * 0.15)
for i in range(fade_height):
    factor = i / float(fade_height)
    row_idx = ch - fade_height + i
    final_np[row_idx, :, 3] = (final_np[row_idx, :, 3].astype(np.float32) * (1.0 - (factor ** 1.6))).astype(np.uint8)

final_cutout = Image.fromarray(final_np, mode="RGBA")

# Save transparent assets
final_cutout.save(output_cutout, "PNG", optimize=True)
final_cutout.save(output_afu, "PNG", optimize=True)
final_cutout.save("src/assets/afu-cutout.png", "PNG", optimize=True)

# Also save square profile crop for general UI avatars / meta
square_size = min(cw, int(ch * 0.72))
sq_left = (cw - square_size) // 2
sq_crop = rgb_cropped.crop((sq_left, 0, sq_left + square_size, square_size))
sq_crop.save(output_profile, "JPEG", quality=95)
sq_crop.save("src/assets/profile-photo.jpg", "JPEG", quality=95)
print(f"Saved cutouts and profile avatars.")

# 4. Generate Highly Accurate 2.5D Depth Map:
# Physical depth geometry of folded arms pose:
# - Crossed forearms, hands, and wristwatch are physically closest to camera (z = maximum)
# - Chest, tie, lapels, chin, nose, and face are mid-depth (z = high)
# - Shoulders, neck, ears, and sides are deeper (z = medium)
alpha_mask = np.array(final_cutout.split()[-1]) / 255.0
gray = np.array(final_cutout.convert("L")) / 255.0

# Base anatomical gradient:
# Arms crossed region is roughly between y = 52% and 78% of image height
y_grid = np.linspace(0.0, 1.0, ch)[:, None]
x_grid = np.linspace(-1.0, 1.0, cw)[None, :]

# Radial dome from center outward (center is closer than side edges)
dome = 1.0 - (np.abs(x_grid) ** 2) * 0.38

# Depth curve:
# Head top (~0.2): depth ~ 190
# Face (~0.28): depth ~ 220
# Chest & tie (~0.45): depth ~ 205
# Crossed arms & watch (~0.60 - 0.75): depth ~ 250 (CLOSEST TO CAMERA!)
# Lower jacket (~0.85): depth ~ 160
depth_y = np.piecewise(y_grid, 
    [y_grid < 0.22, (y_grid >= 0.22) & (y_grid < 0.48), (y_grid >= 0.48) & (y_grid < 0.78), y_grid >= 0.78],
    [
        lambda y: 170.0 + (y / 0.22) * 45.0,                         # head
        lambda y: 215.0 - ((y - 0.22) / 0.26) * 20.0,               # face to chest
        lambda y: 195.0 + np.sin((y - 0.48) / 0.30 * np.pi) * 60.0, # crossed arms peak ~255
        lambda y: 200.0 - ((y - 0.78) / 0.22) * 90.0                # lower waist
    ]
)

base_depth = depth_y * dome

# Add fine surface detail from grayscale luminosity (tie texture, watch highlight, facial relief)
fine_detail = (gray - 0.5) * 35.0

depth_map = (base_depth + fine_detail) * alpha_mask
depth_map = np.clip(depth_map, 0, 255).astype(np.uint8)

depth_img = Image.fromarray(depth_map, mode="L")
# Smooth with Gaussian blur to prevent vertex pinch artifacts in Three.js
depth_img = depth_img.filter(ImageFilter.GaussianBlur(radius=3.2))
depth_img.save(output_depth, "PNG", optimize=True)
depth_img.save("src/assets/afu-depth.png", "PNG", optimize=True)

# Copy to conversation artifact directory as well
depth_img.save("C:/Users/afuad/.gemini/antigravity/brain/5b14c3f8-4515-4e22-95dc-75df27baa657/afu-depth.png", "PNG", optimize=True)
final_cutout.save("C:/Users/afuad/.gemini/antigravity/brain/5b14c3f8-4515-4e22-95dc-75df27baa657/afu-cutout.png", "PNG", optimize=True)
sq_crop.save("C:/Users/afuad/.gemini/antigravity/brain/5b14c3f8-4515-4e22-95dc-75df27baa657/profile-photo.jpg", "JPEG", quality=95)

print("PROCESSING FINISHED WITH EXCELLENCE!")
