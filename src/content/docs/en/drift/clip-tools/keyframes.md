---
sidebar_position: 10
title: Keyframes & Bezier curve graph editor
description: "Animate any property in Drift: dual-mode keyframe lanes, visual Bezier graph curves, tangent handles, and organic easing presets."
---

# Keyframes & Bezier curve graph editor

Keyframes record a property's value at a specific timestamp so Drift can smoothly interpolate between values over time. Animate camera zooms, position pans, volume fades, text gradient shimmers, and complex shader parameters with precision.

![Keyframe edit strip](../assets/keyframes.avif)

---

## 1. Setting Keyframes

Every animatable property in Drift displays a **Diamond Icon** next to its parameter field:

1. Move the playhead on the timeline to the starting moment.
2. Click the **Diamond Icon** next to the property (e.g. `Transform.scale` or `Audio.volume`). The diamond turns solid yellow, indicating an active keyframe.
3. Move the playhead forward in time to the ending moment.
4. Adjust the property value. Drift automatically creates a second keyframe.
5. Press **Space** to preview. Drift smoothly interpolates between the two states.

> [!TIP]
> Enable **Auto Keyframes** at the top of the Transform or Effects inspectors: with this active, any on-screen drag or slider adjustment instantly records a keyframe at the current playhead without clicking diamonds.

---

## 2. Dedicated Keyframes Workspace (`Alt+9`)

To fine-tune keyframe timing across multiple properties simultaneously, open the **Keyframes Workspace** (**Alt+9**). The layout is on [Keyframes](../workspaces/keyframes). The lower pane displays the comprehensive Keyframe Editor with two distinct modes:

### Lanes Mode (Dope Sheet)
- Displays horizontal property tracks underneath each clip.
- Keyframes appear as draggable diamonds along the time ruler.
- **Move Keyframes**: Click and drag any diamond horizontally to adjust when the motion begins or ends.
- **Multi-Key Select**: Box-drag across diamonds to move entire animation blocks together.
- **Delete Keyframes**: Select diamonds and press **Delete**.

### Curves Mode (Bezier Graph Editor)
Click **Curves** at the top of the Keyframes panel to switch to the visual curve editor:
- Visualizes values as mathematical Bezier curves.
- The horizontal axis is time; the vertical axis is parameter value.
- Click any keyframe knot on the graph to reveal its **Tangent Handles**.
- Drag tangent handles to shape the acceleration and deceleration of the motion (e.g. steep slopes mean rapid movement; flat slopes mean gradual drift).

---

## 3. Easing Curve Presets

Linear keyframing creates stiff, robotic motion. Organic motion requires acceleration and deceleration easing curves.

Select one or more keyframes and choose from Drift's easing presets:

| Easing Preset | Visual Motion | Best Used For |
|---|---|---|
| **Linear** | Constant speed from start to finish. | Mechanical dials, clock hands, steady conveyor moves. |
| **Ease In** | Starts slowly and accelerates toward the end. | Objects falling with gravity, aggressive whip cuts. |
| **Ease Out** | Starts fast and gently decelerates to a stop. | UI cards sliding into view, camera landings, titles. |
| **Ease In-Out** | Smooth acceleration and smooth deceleration. | Elegant cinematic pans, zooms, and organic moves. |
| **Cubic / Quint** | Extreme momentum curve (rapid burst then long coast). | High-energy social media zooms and snappy graphics. |
| **Elastic** | Over-shoots the target value and springs back. | Playful bouncy cartoon stickers and pops. |
| **Bounce** | Simulates a rubber ball bouncing against a floor. | Physics impacts, dropped text blocks. |
| **Custom Bezier** | Freehand tangent handles for total control. | Advanced custom motion graphics. |

---

## 4. Normalization View

When animating different property types on the same clip (for example, **Position X** measured in thousands of pixels alongside **Opacity** measured from 0.0 to 1.0), viewing both curves on the same vertical axis can make small values invisible.

Click **Normalize** on the Keyframes toolbar:
- Scales every curve's visual range into a unified 0% to 100% display height.
- Allows you to synchronize the timing and velocity curves of wildly disparate parameters side-by-side!

---

## 5. What Can Be Keyframed in Drift?

Virtually every parameter across Drift supports animation:

- **Transform**: Position X/Y/Z, Scale, Rotation (Pitch/Yaw/Roll), Opacity, Anchor Pivot.
- **Audio**: Volume, Stereo Pan, Pitch Shift.
- **Text & Shapes**: Size, Letter Spacing, Line Height, Stroke Width, Glow Blur, Gradient Angle, Gradient Offset (`offsetSpeed`), Dash Offset.
- **Masks**: Mask Center X/Y, Width, Height, Feather, Expansion.
- **GPU Effects**: Uniform sliders (Blur Radius, Glow Amount, Glitch Intensity, Color Temp).
- **Depth Effects**: 3D Light coordinates (X/Y/Z), Light Intensity, Focus Depth.
- **PDF Documents**: Page Scroll X/Y, Zoom factor.
