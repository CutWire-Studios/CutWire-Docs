---
sidebar_position: 8
title: "8. Cinematic Color Grading with Scopes & LUTs"
description: "Transform flat footage into a cinematic film aesthetic using Drift's Color Workspace, real-time video scopes, 3-way color wheels, 3D LUTs, and film grain."
---

# Cinematic Color Grading with Scopes & LUTs

Color grading sets the mood, time of day, and emotional tone of your video. In this tutorial, you will master Drift's **Color Workspace**, read live video scopes to ensure accurate exposure, balance color using 3-way wheels, import `.cube` 3D LUTs, and add analog film textures.

---

## 1. Open the Color Workspace

1. In the editor header, click the **Workspace** switcher and select **Color** (or press **Alt+4**).
2. The interface shifts into a color grading suite:
   - **Scopes Panel (Left)**: Live signal analysis (Waveform, Vectorscope, Histogram, Parade).
   - **Preview Viewport (Center)**: Clean frame display with split-screen comparison mode.
   - **Color & Looks Panels (Right)**: Detailed grading controls, 3-way wheels, curves, and LUT catalog.

---

## 2. Read the Video Scopes

![The Scopes panel](../assets/tutorial-08-scopes.avif)

Never grade by eye alone — your computer monitor or room lighting can deceive you. Scopes provide objective data:

1. Look at the **Scopes Panel** on the left. Click **All** to display the primary scopes simultaneously:
   - **Waveform (IRE)**: Measures luminance from pure black (`0 IRE`) at the bottom to peak white (`100 IRE`) at the top. Healthy contrast keeps shadows resting near 5–10 IRE and specular highlights peaking around 90–95 IRE without flattening against the ceiling.
   - **Vectorscope**: A circular chromaticity plot showing color hue and saturation. The angle indicates color (red, yellow, green, cyan, blue, magenta), and distance from the center indicates saturation. Ensure the color distribution does not spill past the outer broadcast legality ring.
   - **RGB Parade**: Plots Red, Green, and Blue channels side by side. If the red channel is significantly higher than blue across the board, the shot has a warm, yellow cast.

---

## 3. Primary Correction: Balancing Exposure & Temperature

![The Color panel with primary correction sliders](../assets/tutorial-08-color.avif)

1. Select your target clip on the timeline.
2. In the **Color Panel** on the right, ensure the **Basic** tab is active:
   - **Exposure**: Compensate for under- or over-exposed shots.
   - **Contrast**: Expands the distance between darks and lights.
   - **Highlights & Shadows**: Pull down **Highlights** (e.g. `-0.3`) to recover blown-out sky detail; push up **Shadows** (`+0.2`) to reveal dark facial details.
   - **Whites & Blacks**: Pin the white and black clipping points.
3. Balance white balance:
   - If indoor lighting made the shot too orange, drag **Temperature** towards blue (negative values).
   - Adjust **Tint** to neutralize green or magenta fluorescent lighting casts.

Watch the RGB Parade line up horizontally as the image achieves neutral white balance.

---

## 4. Stylize Tone with 3-Way Color Wheels

The classic "Teal and Orange" Hollywood look is created by splitting shadow and highlight hues:

1. In the Color Panel, switch to the **Wheels** tab.
2. You will see three color wheels:
   - **Lift (Shadows)**: Controls the darkest areas of the image.
   - **Gamma (Midtones)**: Controls midtones, including skin tones.
   - **Gain (Highlights)**: Controls bright areas, skies, and light fixtures.
3. **Push Shadows towards Teal**: Click the center reticle on the **Lift** wheel and drag it gently towards cyan/blue.
4. **Push Highlights towards Warm Amber**: Click the reticle on the **Gain** wheel and drag it towards yellow/orange.
5. **Adjust Skin Tones with Gamma**: Keep midtones natural by nudging Gamma slightly toward peach/red, ensuring faces look vibrant and alive.
6. Use the vertical slider next to each wheel to adjust individual luminance floors and ceilings.

---

## 5. Shape Dynamic Range with Master Curves

1. Switch to the **Curves** tab in the Color Panel.
2. The white diagonal line represents master luminance:
   - Click near the lower-third and drag downward slightly (deepening deep blacks).
   - Click near the upper-third and drag upward slightly (boosting highlight pop).
   - This classic "S-Curve" adds immediate punch and dimensional contrast.
3. Click the **Red**, **Green**, or **Blue** swatches to tweak individual color curves for stylized cross-processing.

---

## 6. Import and Apply `.cube` 3D LUTs

![The Looks panel](../assets/tutorial-08-looks.avif)

Lookup Tables (LUTs) map color palettes instantly from camera profiles or iconic film stocks:

1. Switch to the **Looks Panel** (next to Color).
2. Drift includes a curated selection of cinematic looks (e.g. *Blockbuster Teal*, *Vintage Warm*, *B&W Noir*). Click any thumbnail to preview the look.
3. To import your own commercial LUTs:
   - Click the **Import look…** button at the top of the panel.
   - Select any standard `.cube` 3D LUT file from your computer.
   - Drift stores the look in your user library where it is permanently available across all projects.
4. **Dial in Look Intensity**: A full-strength LUT is often too aggressive. Drag the **Intensity** slider from `100%` down to `60%` – `70%` for a subtle, professional blend.

---

## 7. Add Film Texture & Analog Grain

Modern digital sensors are often sterile. Add organic warmth with Drift's built-in finishing effects:

1. In the **Color Panel**, switch to the **Finishing** tab (or browse the **Effects** tab in Assets):
   - **Film Grain**: Enable film grain and set **Amount** to `0.25` and **Size** to `1.2` to simulate 35mm motion picture film stock.
   - **Halation**: Simulates red light scatter around bright edges, characteristic of analog celluloid.
   - **Bloom Glow**: Add a soft optical glow to neon lights or sun flares; customize the glow color tint to warm gold.
   - **Vignette**: Set **Amount** to `-0.35` and **Feather** to `0.7` to subtly darken the corners of the frame, drawing viewer focus directly toward the center subject.

---

## 8. Match and Copy Grade Across All Clips

Once you have perfected the look on your hero shot:

1. At the bottom of the Color Panel, click **Apply grade to every clip**.
2. Or use the universal shortcut:
   - Select the graded clip and press **Ctrl+Alt+C** (Copy Effects).
   - Select other clips along your timeline and press **Ctrl+Shift+V** (Paste Effects).
   - Choose **Color Grade** in the paste dialog.

Your entire timeline now shares a cohesive, cinematic visual identity!
