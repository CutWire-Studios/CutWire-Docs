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
| **Fit and centre** | Default | Letterboxes the canvas so the whole frame is visible. The zoom chip resets the view. |
| **Middle-drag** | Pan | Pan around the canvas when zoomed in. |
| **Ctrl + Wheel** | Zoom | Zoom the viewport from 25% to 1200%. |
| **Fullscreen** | Immersive | **Fullscreen preview** (`Ctrl+Shift+F`). Press `Esc` to leave. |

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

- Press **G** (or click **Guides** on the preview) to toggle guides.
- The guides popover lists the built-in sets:
  - **Rule of thirds**
  - **Center cross**
  - **Safe margins**
  - **9:16 frame**, **4:5 frame**, and **1:1 frame**

---

## Preview Optimization & Proxy Modes

To keep playback smooth at 60 fps even when stacking multiple 4K video tracks and GPU effects:

### Preview Quality
Click the **⋯ (Options)** menu on the preview OSD:

- **Full**: Composites exactly what an export would.
- **Half**, **Quarter**, and **1/8 (Eco)**: Fixed fractions of the project resolution. **1/8 (Eco)** is for older laptops with integrated graphics.
- **Auto**: Renders only as many pixels as the preview shows, and lowers that further while playback cannot keep up.

> [!NOTE]
> Lowering preview quality affects the interactive editing display only. Your final video export always renders at 100% full uncompressed quality!

---

## Hardware vs. Software Decode Pipeline

In the preview options menu, select how video streams are decompressed:

- **Auto**: Hardware for high-quality 4K, software otherwise.
- **Software**: Smoother for most clips, and uses more CPU.
- **Hardware** entries are only the decoders that open on this machine: **NVDEC**, **Direct3D 11**, **VAAPI**, **VideoToolbox**, or **MediaCodec**. The menu labels them **Hardware** plus that name.
