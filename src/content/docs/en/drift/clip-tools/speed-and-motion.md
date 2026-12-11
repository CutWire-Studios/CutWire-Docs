---
sidebar_position: 7
title: Speed curves, retiming & slow motion
description: "Master video velocity in Drift: constant speed multipliers, speed curve ramping presets, Bezier velocity graphs, optical slow-mo, and freeze frames."
---

# Speed curves, retiming & slow motion

Varying playback velocity — from smooth optical slow motion to high-energy speed ramping — transforms the pacing of sports, music videos, and action montages. Drift features constant multipliers, velocity presets, and a visual Bezier speed curve editor.

![Speed & Fade properties](../assets/speed-fade.avif)

![Speed curve editor](../assets/speed-curve.avif)

---

## 1. Constant Playback Speed & Reverse

Select any video or audio clip and open **Properties ➔ Speed**:

| Parameter | Options / Range | Notes |
|---|---|---|
| **Speed Multiplier** | `0.10×` to `10.0×` | Standard playback rate. `2.0×` doubles speed; `0.5×` plays in half-speed slow motion. |
| **Speed Presets** | `0.25×`, `0.5×`, `1×`, `1.5×`, `2×`, `4×` | One-click speed buttons. |
| **Reverse Clip** | Toggle | Plays video frames and audio backwards. |
| **Keep Pitch** | Enabled by default | Audio preserves vocal pitch instead of warping into chipmunk or giant frequencies. |
| **Ripple Timeline** | Toggle | Automatically shortens or lengthens the timeline clip duration and shifts subsequent clips flush to prevent gaps. |

---

## 2. Speed Curve Ramping Presets

Dynamic speed ramping alters velocity over the course of a single shot:

1. In the **Speed** inspector, switch from **Constant** to **Speed Curve**.
2. Select from Drift's high-impact velocity presets:

| Curve Preset | Velocity Shape | Ideal Application |
|---|---|---|
| **Montage** | Fast (3×) ➔ Slow (0.3×) ➔ Fast (3×) | Skateboard tricks, gym lifts, martial arts hits, vehicle passes. |
| **Hero Time** | Normal (1×) ➔ Slow-mo apex (0.2×) | Dramatic character entrances, product reveals, climactic decisions. |
| **Bullet Time** | Rapid (4×) ➔ Frozen slow-mo (0.1×) ➔ Rapid (4×) | High-speed action, water droplets, mid-air freeze moments. |
| **Flash In** | Sudden burst (5×) ➔ Normal (1×) | High-energy transitions into a new scene. |
| **Flash Out** | Normal (1×) ➔ Sudden burst (5×) | Aggressive transition whip out of a scene. |

---

## 3. Custom Bezier Speed Graph

To align speed ramps with exact visual cues or audio beats:

1. Click on the visual speed curve canvas to open the full **Speed Curve Editor**.
2. **Knot Handles**: Click anywhere along the line to add a velocity control point.
3. **Tangent Handles**: Click any knot to reveal Bezier handles. Drag handles horizontally to smooth out the transition between fast and slow segments.
4. **Scrubbing Reference**: The playhead marker on the curve canvas syncs with the central preview, making it effortless to place the slowest dip at the exact instant an impact occurs.
5. Click **Apply** to bake the curve onto the timeline clip.

---

## 4. High-Frame-Rate Optical Slow-Motion

When you slow down a standard 30 fps video to 0.25× speed, normal editors duplicate frames, causing choppy playback.

Drift's render engine utilizes source frame pulling:
- When source footage was shot at `60 fps`, `120 fps`, or `240 fps`, Drift pulls every available intermediate hardware frame directly from the source stream.
- In the **Export Dialog**, exporting above project framerate automatically blends source frames, rendering buttery-smooth slow-motion without stuttering.

---

## 5. Freeze Frames

To freeze action dramatically on a single frame:
1. Scrub the timeline playhead to the frame you wish to freeze.
2. In the timeline toolbar or clip context menu, click **Insert Freeze Frame**.
3. Drift slices the clip and inserts a configurable still-frame segment (default: `2.0 s`) that holds the frame motionless before resuming playback.
