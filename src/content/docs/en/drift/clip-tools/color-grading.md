---
sidebar_position: 12
title: Color workspace, wheels & video scopes
description: "Master professional color grading in Drift: live scopes (waveform, vectorscope, parade), 3-way color wheels, curves, .cube 3D LUT import, and batch grading."
---

# Color workspace, wheels & video scopes

Color grading establishes the emotional atmosphere and visual continuity of your project. Drift features a dedicated **Color Workspace** featuring live video scopes, 3-way color wheels, tone curves, `.cube` 3D LUT import, and cinematic finishing effects.

![Color workspace with looks, the graded frame, and scopes](../assets/workspace-color.avif)

---

## 1. The Color Workspace Layout (`Alt+8`)

Switch to **Color** with `Alt+8`, or choose it under **Everyday** in the header. The layout is looks, preview, and scopes on the top row, then the color controls and the timeline underneath. Details: [Color](../workspaces/color).

- **Looks** (top left): the look browser, including `.cube` import.
- **Preview** (top center).
- **Scopes** (top right): **All**, **Histogram**, **Waveform**, **Parade**, and **Vectorscope**. **All** shows histogram, waveform, and vectorscope together.
- **Color** and **Effects · Inspector** (bottom left, tabs, Color in front): **Basic**, **Wheels**, **Curves**, **HSL**, and **Finishing**.
- **Timeline** (bottom right).

---

## 2. Reading Video Scopes

Scopes provide mathematical, objective feedback on exposure and color balance:

| Scope | Signal Display | Target Range |
|---|---|---|
| **Waveform (IRE)** | Luminance distribution from bottom (0 IRE / pure black) to top (100 IRE / peak white). | Keep shadows near 5–10 IRE; keep highlights below 95 IRE to avoid digital clipping. Skin tones typically sit at 60–70 IRE. |
| **Vectorscope** | Circular chromaticity plot showing hue angle and saturation distance from center. | Check that skin tones align with the diagonal **Skin Tone Line** (between yellow and red) regardless of ethnicity. |
| **RGB Parade** | Red, Green, and Blue channels plotted side by side. | Horizontal alignment between R, G, and B indicates neutral white balance. |
| **Histogram** | Pixel count distribution across shadow, midtone, and highlight brightness bins. | Watch for clipped spikes at the extreme left (crushed blacks) or right (blown whites). |

---

## 3. Basic Primary Correction

Select your clip and open the **Basic** tab in the Color Panel:

- **Exposure**: Exposure compensation across the whole image (`-4.0` to `+4.0` EV).
- **Contrast**: Expands or compresses the dynamic distance between shadows and highlights.
- **Highlights & Shadows**: Recovers clipped clouds/skies or reveals details in dark hair and clothing.
- **Whites & Blacks**: Sets the absolute white ceiling and black floor.
- **Temperature**: Warms (amber) or cools (blue) the frame.
- **Tint**: Neutralizes unwanted green or magenta fluorescent lighting casts.
- **Saturation & Vibrance**: Saturation boosts all colors uniformly; Vibrance boosts muted colors while protecting natural skin tones.

---

## 4. 3-Way Color Wheels (Lift, Gamma, Gain)

Under the **Wheels** tab:

- **Lift (Shadows)**: Controls the deepest dark tones. Push slightly toward teal or navy for cinematic shadow depth.
- **Gamma (Midtones)**: Controls middle brightness and facial tones. Keep balanced to preserve natural skin colors.
- **Gain (Highlights)**: Controls bright areas, skies, and practical lights. Push toward warm amber or golden hour tones.
- **Luminance Master Sliders**: Vertical faders alongside each wheel adjust brightness exclusively for that tonal range without shifting color hue.

---

## 5. Master & Per-Channel RGB Curves

Under the **Curves** tab:
- **Master Luma Curve**: Click and drag to add control points. Create an **S-Curve** (pull shadows slightly down, push highlights slightly up) for immediate punch and depth.
- **Red, Green, Blue Channels**: Isolate individual color curves to create vintage analog cross-processing looks (e.g. lift blue in the shadows, pull green from highlights).
- **HSL Adjustments**: Target specific color hues (e.g. isolate green foliage to deepen forest tones without affecting actor skin).

---

## 6. Looks & `.cube` 3D LUT Import

1. Switch to the **Looks Panel**.
2. Browse Drift's built-in looks (Cinematic Teal, Warm Amber, Vintage 70s, Noir B&W).
3. To import third-party LUTs:
   - Click **Import look…**.
   - Select any standard `.cube` 3D LUT file from your computer.
   - Drift converts and stores the 3D LUT inside your user library permanently.
4. **Look Intensity**: Use the intensity slider (e.g., set to `65%`) to blend the LUT naturally with your base grade.

---

## 7. Cinematic Finishing & Batch Grading

### Film Finishing
In the **Finishing** section:
- **Film Grain**: Adds organic 35mm celluloid grain with adjustable amount and size.
- **Chromatic Aberration**: Simulates vintage anamorphic lens edge color fringing.
- **Bloom Glow**: Diffuses specular highlights; choose any custom **Glow Tint** color.
- **Vignette**: Darkens image corners with customizable feather, roundness, color, and center.

### Batch Apply to Entire Project
Click **Apply grade to every clip** at the bottom of the Color Panel to propagate your color grade across every visual clip on the timeline in a single step!
