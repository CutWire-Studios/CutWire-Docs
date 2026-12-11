---
sidebar_position: 4
title: "4. Dynamic Speed Ramping & Motion Keyframing"
description: "Build cinematic action montages using Drift's visual speed curve editor, optical slow-motion, Bezier graph keyframing, and GPU transitions."
---

# Dynamic Speed Ramping & Motion Keyframing

Static footage can feel flat. By pairing **speed ramping** (seamlessly transitioning between fast-forward and slow-motion) with **Bezier keyframed camera moves**, you can turn ordinary action or travel clips into cinematic showstoppers.

![Speed curve editor](../assets/speed-curve.avif)

---

## 1. Select the Clip & Open the Speed Inspector

1. Place your action clip (e.g. sports, car, dance, or drone footage) onto `Track 1` of the timeline.
2. Click the clip to select it.
3. In the **Properties panel** on the right side, switch to the **Speed** tab (speedometer icon).

You will see two primary modes:
- **Constant**: Multiplies playback speed uniformly across the entire clip (e.g. 2.0× or 0.5×).
- **Speed Curve**: Dynamically varies velocity over time using a visual curve. Click **Speed Curve**.

---

## 2. Apply and Customize Speed Ramping Curves

### Selecting a Preset
Under the curve canvas, Drift provides high-impact velocity presets:

| Preset | Flow | Best Used For |
|---|---|---|
| **Montage** | Fast (3×) ➔ Slow (0.3×) ➔ Fast (3×) | Skateboard tricks, gym lifts, impact moments. |
| **Hero Time** | Normal (1×) ➔ Slow-mo climax (0.2×) | Dramatic character entrances or grand reveals. |
| **Bullet Time** | Fast (4×) ➔ Ultra slow-mo (0.1×) ➔ Fast (4×) | High-speed action, water splashes, explosive jumps. |
| **Flash In** | Sudden burst (5×) ➔ Settles to 1× | Energetic scene transitions. |

Click **Montage**. Notice the speed curve graph:
- The horizontal axis represents the timeline duration of the clip.
- The vertical axis represents playback speed (where `1.0×` is normal speed, values above are fast-forward, and values below are slow-motion).

### Editing the Curve Tangent Handles
To align the slow-motion valley with the exact impact moment in your video:
1. Scrub the playhead across the clip until the peak action occurs in the preview (e.g., the exact millisecond a skateboard lands).
2. On the curve canvas, drag the lowest point (the slow-motion knot) horizontally until it lines up with your playhead marker.
3. Click the knot to reveal its **Bezier tangent handles**.
4. Drag the handles outward horizontally to make the speed transition ultra-smooth and buttery, preventing jarring speed snaps.

> [!TIP]
> Drift maintains pitch preservation automatically during speed ramps, meaning audio remains clear without turning into chipmunk squeaks or monstrous rumbles.

---

## 3. Animate Smooth Camera Zooms with Keyframes

![The Keyframe Editor with the Transform and Audio lanes](../assets/tutorial-04-keyframes.avif)

Now add a digital push-in that matches the rhythm of the speed ramp:

1. In the editor header, switch the workspace to **Keyframes** (or press **Alt+9**). The layout is on [Keyframes](../workspaces/keyframes).
2. The lower pane expands into the **Keyframe Editor**, showing all animated properties.
3. Switch the keyframe view from **Lanes** to **Curves**. **Curves** is a button at the top of the Keyframes panel.
4. Click your clip. In the Properties panel, go to the **Transform** tab:
   - Scrub the playhead to the beginning of the slow-motion ramp.
   - Click the **Keyframe diamond icon** next to **Scale** (starts at `100%`).
   - Scrub the playhead to the peak slow-motion frame.
   - Increase **Scale** to `130%` and reposition **Position X/Y** to focus on the subject. A second keyframe diamond appears automatically.

### Smoothing with Easing Curves
By default, linear keyframes produce robotic, mechanical camera moves. Let's make it organic:
1. In the **Keyframe Curves** graph, click the newly created keyframes.
2. In the easing dropdown, select **Ease In-Out** (or choose **Cubic** or **Quint** for dramatic momentum).
3. Drag the tangent handles on the graph to shape the velocity curve.
4. Press **Space** to play. The camera now smoothly accelerates inward, coasts during the slow-mo apex, and snaps cleanly back as the clip speeds away.

---

## 4. Add Dynamic GPU Transitions

To glue your speed-ramped clip to the next shot with explosive energy:

1. In the **Assets panel** (left), switch to the **Transitions** tab (two overlapping triangles).
2. Browse the curated GPU transition library:
   - **Radial Zoom Blur**: Pulls the audience through the screen into the next shot.
   - **Cross Zoom Swirl**: Spins and scales into the adjacent clip.
   - **Voronoi Shatter**: Breaks the frame into dynamic crystalline shards.
3. Drag your chosen transition and drop it directly onto the cut point between the two clips on the timeline.
4. Drag the edges of the transition block on the timeline to tighten its duration to `0.3 s` – `0.5 s` for an aggressive, fast-paced cut.

Press **Ctrl+L** to enable looping, set an In/Out work area over the cut (**I** and **O**), and press **Space** to watch your seamless high-energy sequence playback in real time!
