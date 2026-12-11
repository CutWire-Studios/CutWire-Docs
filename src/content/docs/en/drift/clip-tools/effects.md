---
sidebar_position: 3
title: Visual & GPU effects
description: "Comprehensive guide to Drift's GPU effects engine: 50+ built-in shaders, neural depth lighting, face tracking, film grain, and custom presets."
---

# Visual & GPU effects

Drift features an extensible GPU shader pipeline powered by OpenGL, Vulkan, and Metal. Apply effects directly to video clips, images, text, or global adjustment layers with real-time viewport playback.

![Effects browser](../assets/effects-browser.avif)

---

## Applying & Managing Effects

1. Click any visual clip or adjustment layer on the timeline.
2. In the **Assets panel** (left), open the **Effects** tab.
3. Drag any effect directly onto your clip, or click **Add Effect** inside the clip's **Effects Inspector** (`adj:videoEffects`).
4. Reorder effects by dragging effect headers up or down in the stack (effects process top to bottom).
5. Toggle the **Eye icon** on any effect header to bypass it temporarily.
6. Click the **Keyframe diamond** on any parameter slider to animate its value over time.

---

## Bundled Effects Directory

### 1. Cinematic & Analog Film (Built-in)
- **Film Grain**: Realistic 35mm motion picture silver-halide grain simulation with customizable amount and grain size. Built directly into Drift with zero addons required.
- **Chromatic Aberration**: Simulates vintage lens edge prism color fringing with red/blue channel displacement. Built-in.
- **Bloom Glow**: High-end optical bloom diffusing bright highlights. Now includes a **Glow Tint** color picker to tint glows to golden, neon pink, or cyber cyan.
- **Vignette**: Complete controls for dark corner falloff: **Amount**, **Feather**, **Roundness**, **Color**, and **Center X/Y** positioning.
- **Halation**: Simulates warm orange/red light scatter around high-contrast edges, mimicking classic Kodak Vision3 stock.
- **Super 8 Film & VHS CRT**: Authentic scanlines, color bleed, tracking jitter, and magnetic head noise.

### 2. AI Depth Effects (Neural Depth Map)
Drift generates real-time neural depth maps (distance from the camera) to power 3D lighting and lens simulation:

| Effect | Function | Key Controls |
|---|---|---|
| **Depth Relight** | Places up to 4 dynamic 3D point or spot lights in your 2D video scene that cast realistic specular lighting. | `ambient`, `light1..4_color`, `intensity`, `x/y/z` (z: -1 front to +1 back), `cone`, `radius`. |
| **Depth Focus** | Cinematic depth-of-field lens blur that blurs foreground and background based on optical distance. | `focusDepth`, `focusRange`, `blur` radius, **AutoFocus** tracking point. |
| **Depth Fog** | Atmospheric volumetric haze and fog thickening with physical distance from the camera. | `fogColor`, `density`, `start`, `ground` height. |
| **Depth Occlude** | Places text, 3D models, or graphics physically behind people or objects based on spatial distance. | `threshold`, `softness`. |
| **Depth View** | Diagnostic view displaying the raw neural depth map in greyscale or color spectrum. | `colorize`. |

### 3. Face Tracking Filters
Using the neural face mesh model, Drift tracks 468 3D facial landmarks in real time:
- **Face Retouch**: Subtle skin smoothing, eye brightening, and teeth whitening.
- **Face Mesh 3D**: Renders futuristic holographic wireframes over tracked faces.
- **Face Props**: Attaches 3D glasses, hats, and digital masks that follow head turns and tilts.
- **Face Distortions**: Alien Head, Big Eyes, Fat/Slim Face, Fisheye, Wide Mouth.

### 4. Glitch, Retro & Stylize
- **Digital Glitch, Block Glitch, Scanline Glitch**: Compression corruption, macroblocking, and packet loss simulation.
- **RGB Split**: Dynamic red/green/blue channel separation.
- **Droste Zoom**: Infinite recursive spiral zoom.
- **Oil Paint, Comic Halftone, Pencil Sketch**: Expressive painterly rendering.
- **Edge Neon**: Vibrant glowing edge detection.
- **Star Filter & Bling Sparkle**: Cross-screen anamorphic sparkles on bright specular highlights.

### 5. Motion & Impact
- **Beat Shake**: Rhythmic screen shake synchronized to audio tempo or manual triggers.
- **Motion Trail & Time Echo**: Long exposure ghosting and light trails.
- **Shockwave Pulse & Zoom Pulse**: Sudden explosive visual impacts for montage cuts.

---

## Saving & Sharing Effect Presets

If you combine multiple effects into a signature look (e.g. Film Grain + Halation + Bloom Glow + Vignette):

1. At the bottom of the clip's Effects stack, click **Save Stack as Preset**.
2. Give your preset a title (e.g. *"90s Grunge Film"*).
3. The preset appears under **Assets ➔ Effects ➔ My Presets** and can be dragged onto any clip across any project with one click!
