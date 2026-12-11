---
sidebar_position: 9
title: Preview viewport & compositing
description: "Master the Drift preview engine: 100% WYSIWYG compositing, 2D/3D transform gizmos, composition guides, resolution proxies, and hardware decoding."
---

# Preview viewport & compositing

The center viewport displays your composition at the current playhead position. Drift operates on a single unified compositor: **what you see in the preview is 100% pixel-identical to what renders during export**.

![Preview viewer with toolbar controls](./assets/preview-toolbar.avif)

---

## Viewport Controls & Frame Fitting

| Control | Mode | Behavior |
|---|---|---|
| **Fit** | Default | Letterboxes or pillarboxes the frame so the complete canvas is visible within the panel. |
| **Fill** | Zoomed | Scales the composition to completely fill the panel area (viewer only — does not alter export). |
| **Middle-Drag** | Pan | Pan freely around the canvas when zoomed in. |
| **Ctrl + Wheel** | Zoom | Smoothly zoom in and out of the viewport from 10% to 800%. |
| **Fullscreen** | Immersive | Expands preview across your entire monitor with an auto-fading On-Screen Display (OSD) transport bar. Press `Escape` to return. |

---

## 2D & 3D Transform Gizmos

When any visual clip (video, image, text, sticker, 3D model) is selected, interactive manipulation handles appear directly on the preview:

### 2D Manipulation
- **Drag Box Center**: Moves the clip along X and Y axes.
- **Corner Handles**: Proportionally scale the clip.
- **Edge Grips**: Stretch width or height independently (hold `Shift` to constrain proportions).
- **Rotation Ring**: Rotate around the clip's center pivot point.
- **Center Pivot Point**: Drag the anchor point to rotate or scale from corners or edges rather than center.

### 3D Gizmo Tools
When working in 3D or with `.gltf`/`.obj` models, activate Drift's 3D axis gizmo:

| Tool | Shortcut | Behavior |
|---|---|---|
| **Translate** | `T` | Draggable Red (X), Green (Y), and Blue (Z depth) arrows. |
| **Rotate** | `R` | Spherical rotation rings for Pitch, Yaw, and Roll. |
| **Scale** | `E` | 3D axis scaling cubes. |
| **Orientation** | `Shift+T` | Toggle between World space and Local object space. |

### Multi-Select Group Transforms
Hold `Shift` and click multiple clips on the preview or drag a marquee box on the timeline. A shared bounding box appears allowing you to reposition, rotate, and scale multiple layers simultaneously in both 2D and 3D space.

---

## Composition Guides & Safe Zones (`G`)

Ensure your typography and critical action remain legible across TV screens and mobile UI overlays:

- Press **G** (or click the **Guides** icon on the preview toolbar) to toggle guides.
- Open the **Guides Popover** to select active overlays:
  - **Rule of Thirds**: Standard 3×3 grid for balancing horizon lines and focal points.
  - **Center Crosshair**: Precise alignment cross marking the exact geometric center.
  - **Title Safe Zone (80%)**: Guarantees captions are not cut off by smart TV borders or TikTok comment trays.
  - **Action Safe Zone (90%)**: Safe boundaries for critical visual action.
  - **Custom Grid**: Adjustable pixel spacing for precision graphic design.

---

## Preview Optimization & Proxy Modes

To keep playback smooth at 60 fps even when stacking multiple 4K video tracks and GPU effects:

### Preview Quality
Click the **⋯ (Options)** menu on the preview OSD:

- **Full (1:1)**: Composites at full project resolution (e.g. 3840×2160).
- **Half (1/2)**: Renders at half resolution; cuts GPU workload by 75%.
- **Quarter (1/4)**: Ideal for complex multi-track timelines with heavy blurs.
- **1/8 (Eco)**: Ultra-lightweight proxy mode designed specifically for older laptops running integrated graphics.
- **Auto (Recommended)**: Dynamically scales viewport resolution to match your screen window size, dropping resolution only when playback cannot maintain target frame rate.

> [!NOTE]
> Lowering preview quality affects the interactive editing display only. Your final video export always renders at 100% full uncompressed quality!

---

## Hardware vs. Software Decode Pipeline

In the preview options menu, select how video streams are decompressed:

- **Auto (Default)**: Automatically selects hardware GPU decoding for heavy 4K/60fps streams and CPU software decoding for lightweight clips.
- **Hardware GPU**: Forces decompression on dedicated hardware silicon (NVDEC, Intel QuickSync, VA-API, VideoToolbox), freeing your CPU for effects and UI.
- **Software (CPU)**: Uses multi-threaded FFmpeg software decoders; provides maximum compatibility for unusual codecs or variable-frame-rate phone recordings.
