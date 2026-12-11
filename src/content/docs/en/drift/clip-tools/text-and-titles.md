---
sidebar_position: 1
title: Text, titles & motion typography
description: "Comprehensive guide to typography in Drift: on-canvas editing, shading layer stack, multi-stop gradients, kinetic text animations, and style presets."
---

# Text, titles & motion typography

Drift features a motion-graphics typography engine capable of everything from simple subtitles to After Effects-style kinetic title animations.

![Text style inspector](../assets/text-inspector.avif)

---

## Adding and Editing Text

1. In the **Assets panel** (left), open the **Text** tab.
2. Click **Add Text** or drag a preset title card onto any track on the timeline.
3. Edit content in either of two ways:
   - **On-Canvas**: Double-click the text directly inside the central preview viewport to type inline.
   - **Inspector**: Select the clip and type in the **Text Content** field of the **Text Inspector** on the right.

---

## Typography & Formatting Controls

Under the **Type** sub-tab:

| Parameter | Options / Range | Notes |
|---|---|---|
| **Font Family** | System fonts + installed font packs | Download Google Fonts and display fonts via **Addons**. |
| **Weight** | Thin (100) to Black (900) | Full support for variable font axes. |
| **Size** | 8 px to 500 px | Proportional point size. |
| **Case Transform** | None, UPPERCASE, lowercase, Capitalize | Switch case dynamically without retyping words. |
| **Decorations** | Underline, Strikethrough, Box Pill | Accents words or phrases. |
| **Alignment** | Left, Center, Right, Justified | Horizontal and vertical block alignment. |
| **Tracking** | Letter spacing (`-10 px` to `+100 px`) | Tighten or expand character spacing. |
| **Leading** | Line height (`0.5×` to `3.0×`) | Vertical gap between text lines. |
| **Path Bend** | Curved / Arc angle (`-180°` to `+180°`) | Bends text along a circular baseline. |

---

## Advanced Shading Layer Stack

Unlike editors with only a single outline and shadow, Drift features an extensible **Shading Stack** (`layers`): you can stack multiple fills, outlines, glows, and extrusions in any order.

Click `+` under **Shading Layers** to add:

### 1. Fills & Gradients
- **Solid Paint**: Any RGB or hex color with alpha opacity.
- **Multi-Stop Gradients**: Linear, Radial, or Sweep gradients.
  - Add unlimited color stops on the gradient slider.
  - **Angle & Offset**: Rotate and position the gradient across the text block.
  - **Moving Gradients (`offsetSpeed`)**: Enter a speed value to make the gradient shimmer and continuously travel across the text over time!

### 2. Strokes & Outlines
- **Stroke Alignment**:
  - **Outside**: Expands outward; preserves internal character letterforms.
  - **Center**: Standard centered stroke.
  - **Inside**: Contracts inward into character shapes.
- **Dash Patterns**: Solid, Dashed, Dotted, or Dash-Dot with animatable **Dash Offset**.
- **Hand-Drawn Sketch Wobble**: Enable `sketchLength` and `sketchDeviation` to give computer fonts an organic, hand-drawn comic or doodle wobble!

### 3. Glow & Shadows
- **Drop Shadow**: Independent X/Y offset, blur radius, color, and opacity.
- **Neon Glow**: Diffuse outer radiance with customizable bloom intensity and spread.

### 4. 3D Extrusion
- Projects depth behind the letters at an isometric angle, turning 2D text into physical-looking 3D block lettering.

---

## Kinetic Text Animations (In, Out, Loop)

Bring text to life with Drift's per-unit kinetic text animation engine:

1. In the Text Inspector, switch to the **Animate** sub-tab.
2. Three independent animation slots are available:
   - **In**: Entrance transition when the clip begins.
   - **Out**: Exit transition as the clip ends.
   - **Loop**: Continuous ambient motion throughout the clip's duration.

### Built-in Presets
- **Typewriter**: Types out characters one by one with a blinking cursor.
- **Pop / Bounce**: Letters pop upward with spring physics.
- **Wave**: Sinusoidal floating wave across characters.
- **Blur Reveal**: Letters transition smoothly from frosted camera blur to sharp focus.
- **Stagger Slide**: Characters slide in from screen edges with momentum easing.
- **Flicker**: Retro neon sign flickering animation.
- **Karaoke Highlight**: Changes font color word by word in time with spoken audio.

### Unit & Stagger Controls
- **Stagger Unit**: Animate by **Character**, **Character with Spaces**, **Word**, or **Line**.
- **Stagger Amount**: Control the delay between subsequent letters entering the screen.
- **Easing**: Smooth each letter's motion with Ease Out, Cubic, or Elastic bounce curves.

---

## Style Packs & Presets

Save hours of styling by using pre-made typography recipes:
- In the Text tab, browse **Style Packs** (Neon Cyberpunk, Cinematic Gold, Minimalist Bold, Cartoon Bubble, Retro 80s).
- Click any preset to instantly replace the entire shading stack.
- To save your own custom style, click **Save as Style Preset** at the bottom of the inspector; your style is immediately saved to your user library for future projects.
