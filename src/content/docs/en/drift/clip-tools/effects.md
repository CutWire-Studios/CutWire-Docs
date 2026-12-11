---
sidebar_position: 3
title: Visual & GPU effects
description: "Comprehensive guide to Drift's GPU effects engine: 76 built-in effects, neural depth lighting, face tracking, film grain, and custom presets."
---

# Visual & GPU effects

Drift features an extensible GPU shader pipeline powered by OpenGL, Vulkan, and Metal. Apply effects directly to video clips, images, text, or global adjustment layers with real-time viewport playback.

![Effects browser](../assets/effects-browser.avif)

---

## Applying & Managing Effects

1. Click any visual clip or adjustment layer on the timeline.
2. In the **Assets panel** (left), open the **Effects** tab.
3. Drag any effect onto the selected clip. With no effects yet, **Effects** in Properties offers **Browse effects**. **Save as preset…** stores the stack.
4. Reorder effects by dragging effect headers up or down in the stack (effects process top to bottom).
5. Toggle the **Eye icon** on any effect header to bypass it temporarily.
6. Click the **Keyframe diamond** on any parameter slider to animate its value over time.

---

## Bundled Effects Directory

### 1. Cinematic & Analog Film (Built-in)
- **Film Grain**: Realistic 35mm motion picture silver-halide grain simulation with customizable amount and grain size. Built directly into Drift with zero addons required.
- **Chromatic Aberration**: Simulates vintage lens edge prism color fringing with red/blue channel displacement. Built-in.
- **Bloom / Glow**: Threshold, Intensity, Radius, and Tint. **Bloom** is a separate effect with Intensity and Radius.
- **Vignette**: Complete controls for dark corner falloff: **Amount**, **Feather**, **Roundness**, **Color**, and **Center X/Y** positioning.
- **Halation**: Simulates warm orange/red light scatter around high-contrast edges, mimicking classic Kodak Vision3 stock.
- **Super 8** and **VHS / CRT**: grain, scratches, scanlines, and color bleed.

### 2. AI Depth Effects (Neural Depth Map)
Drift generates real-time neural depth maps (distance from the camera) to power 3D lighting and lens simulation:

| Effect | What it does |
|---|---|
| **3D Relight** | Relights the picture from depth. Up to four lights, each with Colour, Brightness, and position. |
| **Depth of Field** | Blurs by distance. **Focus distance**, **Sharp range**, **Blur**, and **Follow focus point**. |
| **Depth Fog** | Fog by distance. **Colour**, **Density**, **Starts at**, and **Low-lying**. |
| **Behind Subject** | Puts another clip behind nearer parts of the picture. **Distance** and **Edge softness**. |
| **Depth View** | Shows the depth map. **Colour map** and **Snap to edges**. |

### 3. Face Tracking Filters
Using the neural face mesh model, Drift tracks 468 3D facial landmarks in real time:
- **Face Retouch**: Subtle skin smoothing, eye brightening, and teeth whitening.
- **3D Face Mesh**: Wireframe and fill over a tracked face.
- **Face Props**: A prop that follows the head.
- **Face distortions**: **Alien Head**, **Big Eyes**, **Fat / Slim Face**, **Face Fisheye**, **Wide Mouth**.

### 4. Glitch, Retro & Stylize
- **Digital Glitch, Block Glitch, Scanline Glitch**: Compression corruption, macroblocking, and packet loss simulation.
- **RGB Split**: Dynamic red/green/blue channel separation.
- **Infinite Zoom**: Recursive zoom.
- **Oil Paint**, **Comic**, and **Pencil Sketch**.
- **Edge Glow / Neon**: Threshold, Intensity, and Radius. Colour is fixed.
- **Star Filter** and **Bling**.

### 5. Motion & Impact
- **Beat Shake**: Rhythmic screen shake synchronized to audio tempo or manual triggers.
- **Directional Smear**: Amount, Angle, and Length.
- **Shockwave / Pulse** and **Zoom Punch**.

---

## Saving & Sharing Effect Presets

If you combine multiple effects into a signature look (e.g. Film Grain + Halation + Bloom / Glow + Vignette):

1. In the clip's Effects stack, click **Save as preset…**.
2. Name the preset.
3. It appears under **Assets → Templates → My presets**.
