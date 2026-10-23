import os
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
from rembg import remove, new_session

input_path = "public/AFU.jpeg"
output_cutout = "public/afu-cutout.png"
output_afu = "public/afu.png"
output_depth = "public/afu-depth.png"

print("1. Loading original image...")
img = Image.open(input_path).convert("RGB")
w, h = img.size
print(f"Original size: {w}x{h}")

print("2. Removing background using u2netp...")
session = new_session("u2netp")
cutout = remove(img, session=session)
print("Background removed successfully!")

# Let's crop to half-body: top of head to just below belt.
alpha = np.array(cutout.split()[-1])
non_zero = np.argwhere(alpha > 30)

y_min, x_min = non_zero.min(axis=0)
y_max, x_max = non_zero.max(axis=0)
print(f"Subject bounding box: y=[{y_min}, {y_max}], x=[{x_min}, {x_max}]")

subj_h = y_max - y_min
# Top of head to just below belt (around 52% of total height from top)
half_body_bottom = int(y_min + subj_h * 0.52)

crop_top = max(0, y_min - int(subj_h * 0.02))
crop_bottom = min(h, half_body_bottom)
# Generous horizontal padding for shoulders
crop_left = max(0, x_min - int((x_max - x_min) * 0.05))
crop_right = min(w, x_max + int((x_max - x_min) * 0.05))

cropped = cutout.crop((crop_left, crop_top, crop_right, crop_bottom))
cw, ch = cropped.size
print(f"Cropped half-body size: {cw}x{ch}")

# Light enhancement: balanced exposure, slight contrast, natural skin tone, subtle sharpen
rgb_cropped = cropped.convert("RGB")
alpha_channel = cropped.split()[-1]

# Contrast & sharpness
enhancer = ImageEnhance.Contrast(rgb_cropped)
enhanced = enhancer.enhance(1.08)
enhancer = ImageEnhance.Sharpness(enhanced)
enhanced = enhancer.enhance(1.15)
enhancer = ImageEnhance.Color(enhanced)
enhanced = enhancer.enhance(1.05)

# Re-attach alpha
final_portrait = Image.merge("RGBA", (*enhanced.split(), alpha_channel))

# Smoothly fade bottom edges so it doesn't look chopped (fade last 14% of height)
final_np = np.array(final_portrait)
fade_height = int(ch * 0.14)
for i in range(fade_height):
    factor = i / float(fade_height)
    row_idx = ch - fade_height + i
    final_np[row_idx, :, 3] = (final_np[row_idx, :, 3].astype(np.float32) * (1.0 - (factor ** 1.5))).astype(np.uint8)

final_cutout = Image.fromarray(final_np, mode="RGBA")
final_cutout.save(output_cutout, "PNG", optimize=True)
final_cutout.save(output_afu, "PNG", optimize=True)
final_cutout.save("src/assets/afu-cutout.png", "PNG", optimize=True)
print(f"Saved cutouts to {output_cutout} and {output_afu}")

# Generate Depth Map:
# High quality 2.5D depth map based on vertical anatomical gradient + facial depth estimation + alpha mask
alpha_mask = np.array(final_cutout.split()[-1]) / 255.0
gray = np.array(final_cutout.convert("L")) / 255.0

# Vertical torso gradient: Head (high) to waist (lower)
y_indices = np.linspace(1.0, 0.38, ch)[:, None] # 1.0 at head, 0.38 at waist
# Horizontal center dome: Center of body is closer than edges
x_indices = 1.0 - (np.abs(np.linspace(-1.0, 1.0, cw)[None, :]) ** 2) * 0.35

depth_base = y_indices * x_indices * 220.0
# Add facial / tie brightness bump (features stand out forward)
depth_features = gray * 45.0

depth_map = (depth_base + depth_features) * alpha_mask
depth_map = np.clip(depth_map, 0, 255).astype(np.uint8)

depth_img = Image.fromarray(depth_map, mode="L")
# Smooth depth to avoid displacement spikes
depth_img = depth_img.filter(ImageFilter.GaussianBlur(radius=3.5))
depth_img.save(output_depth, "PNG", optimize=True)
depth_img.save("src/assets/afu-depth.png", "PNG", optimize=True)
print(f"Saved depth map to {output_depth}")
print("ALL IMAGE PROCESSING COMPLETED SUCCESSFULLY!")
