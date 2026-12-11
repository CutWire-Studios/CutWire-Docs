---
sidebar_position: 2
title: Stickers, shapes, 3D models & vectors
description: "How to use emojis, vector shapes, Lottie motion graphics, 3D models, and PDF vector layouts in Drift."
---

# Stickers, shapes, 3D models & vectors

Graphic overlays — from animated emoji reactions to scalable vector shapes and full 3D models — bring clarity and motion polish to edits.

![Stickers panel](../assets/stickers-shapes.avif)

---

## 1. Emoji & Sticker Overlays

1. In the **Assets panel** (left), open the **Stickers** tab.
2. Browse categorized sticker packs (Badges, Arrows, Social Media, Reactions, Celebrations).
3. Click **More Emoji** to open the complete UTF-16 emoji glyph library.
4. Drag any sticker directly onto a track above your video clip.
5. In the preview viewport, use transform handles to position and scale the sticker.

> [!TIP]
> You can lock any sticker or emoji to follow moving people or cars using Drift's [Object Tracking](./tracking).

---

## 2. Vector Shapes & Advanced Shading

Drift includes a library of resolution-independent vector shapes that never pixelate:

### Built-in Shape Catalog
- **Basic**: Rectangle, Rounded Rectangle, Square, Ellipse, Circle, Triangle, Right Triangle, Diamond, Pentagon, Hexagon, Octagon, Parallelogram, Trapezoid.
- **Arrows**: Pointing Arrow, Double Arrow, Block Arrow, Curved Arrow, Chevron.
- **Callouts**: Speech Bubble, Thought Bubble, Rounded Bubble, Rectangular Callout.
- **Graphic Elements**: Star, Burst, Lightning Bolt, Cloud, Heart, Cross, Ribbon Banner.

### Shape Shading Stack
Shapes in Drift utilize the same multi-layer shading stack as text:
- **Multiple Fills**: Solid color, multi-stop linear or radial gradients with moving `offsetSpeed`.
- **Strokes & Borders**: Inside, outside, or centered outlines.
- **Dash Patterns**: Solid, dashed, dotted, or dash-dot with keyframable **Dash Offset** (creates rotating dashed borders).
- **Sketch Wobble**: Hand-drawn organic wobble (`sketchLength` and `sketchDeviation`).
- **Corner Roundness**: Smooth corner rounding slider for rectangles and polygons.

---

## 3. Lottie & DotLottie Vector Motion Graphics

Import high-end vector animations created in Adobe After Effects or Figma:
1. Drag any `.json` or `.lottie` file directly into your Media library.
2. Drag it onto a timeline track.
3. In **Properties ➔ Motion**, control playback speed, loop settings, or keyframe the animation progress directly to freeze or scrub the graphic at specific moments.

---

## 4. 3D Model Compositing (`.gltf`, `.glb`, `.obj`)

Drift includes a native 3D viewport engine for real-time 3D asset compositing:

1. Import any 3D asset in standard `.glb`, `.gltf`, or `.obj` format into your Media tab.
2. Drag the 3D model onto the timeline.
3. In **Properties ➔ 3D Model**:
   - Rotate the model across Pitch, Yaw, and Roll axes.
   - Adjust ambient and directional 3D scene lighting.
   - Use the **3D Gizmo** in the preview viewport (`T` to translate, `R` to rotate, `E` to scale) to manipulate the model in 3D space.

---

## 5. Vector PDF Documents

Present slides, multi-page brochures, or vector diagrams directly on the timeline:
1. Import a `.pdf` document.
2. In **Properties ➔ PDF**:
   - Select page range or set multi-page layout: **Column**, **Row**, or **Grid**.
   - Animate document navigation using keyframed `pdf.scrollX`, `pdf.scrollY`, and `pdf.zoom` to pan across pages dynamically.
