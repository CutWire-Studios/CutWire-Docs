---
sidebar_position: 8
title: Cutouts, masks & segmentation
description: "Isolate subjects and shapes in Drift: SAM 2 and RVM neural cutouts, per-frame brush fixes, polygon rotoscoping, and one-click tracked blur."
---

# Cutouts, masks & segmentation

Drift provides a complete masking and segmentation suite: geometric vector masks, freehand polygon rotoscoping, state-of-the-art neural AI subject cutouts, per-frame brush fixes, and one-click privacy blur.

![Cutouts properties tab](../assets/cutouts.avif)

![Mask tools on the selected clip](../assets/masking-panel.avif)

![Remove background window](../assets/subject-cutout.avif)

---

## 1. Geometric & Vector Masks

To isolate or shape an area on any visual clip (video, image, or adjustment layer):

1. Select the clip on the timeline and open **Properties ➔ Masks**.
2. Click **Add Mask** and choose a mask type:

| Shape Type | Shortcut | Usage |
|---|---|---|
| **Rectangle** | `R` | A box. These shortcuts apply while masking. |
| **Ellipse** | `E` | An oval. |
| **Polygon** | `P` | Click points. **Enter** or a click on the first point closes the shape. |
| **Brush** | `B` | Paint the mask. `[` and `]` change the radius. `X` switches paint and erase. |
| **AI object** | `A` | Click a subject for a cutout. |

### Mask Properties
- **Feather**: Softens the mask edge, in pixels.
- **Invert**: Flips the matte.

> [!TIP]
> Enable **Keep mask handles up** in the preview options menu (`⋯`) if you want the mask outlines to remain visible on the preview even when you click away to another clip!

---

## 2. AI Neural Subject Cutouts

Drift eliminates greenscreens by leveraging two cutting-edge neural segmentation backends:

1. Select the clip and click **Remove background** (Properties → Masks, or Assets → Masks). `A` is the AI object mask tool while masking.
2. The window is titled **Remove background**.

### People (automatic)
RVM cuts out people with nothing to click. **Quality** is **Best quality (slower)** or **Fast**.

### Anything (click to pick)
SAM 2. **Left-click** marks the subject. **Right-click** marks what to exclude. Click a marker to remove it. **Clear points** removes the marks. Then click **Remove background** to run the pass over the clip.

The cutout adds a mask layer under the clip. The clip itself is left alone.

---

## 3. Surgical Per-Frame Brush Fixes

In scenes with fast motion, motion blur, or occlusion, an AI model might occasionally drop a finger or clip an earring on a couple of frames. Drift allows surgical frame-level corrections:

1. Scrub the playhead to the frame containing the edge flaw.
2. Select the **Brush** tool in the preview toolbar:
   - Press **[** (Left Bracket) to decrease brush size.
   - Press **]** (Right Bracket) to increase brush size.
   - Press **X** to toggle between **Paint to Add** (restore missing area) and **Paint to Erase** (erase unwanted background bleed).
3. Paint directly on the preview over the affected pixels.
4. Drift records a frame-specific fix for that exact timestamp without disrupting the AI track on neighboring frames.
5. **Clear fix on this frame** restores that frame.

---

## 4. One-Click "Blur This Area" / "Pixelate This Area"

Censoring a face, credit card, license plate, or computer monitor is a one-click operation in Drift:

1. Create a mask over the object you wish to censor.
2. (Optional) Run the motion tracker so the mask follows the moving object across the frame.
3. In the masking panel, click **Blur this area** and choose **Blur** or **Pixelate**.
4. **Blur** applies **Gaussian Blur (GPU)**. **Pixelate** applies **Pixelate**. Drift reports **Blur added on an adjustment layer. Adjust the amount in the Effects tab.**

---

## 5. Mask Motion Tracking

Every mask row in Drift includes built-in optical motion tracking:
- **Track Forward (`Ctrl+T`)**: Tracks the mask ahead in time from the playhead.
- **Track Backward (`Ctrl+Shift+T`)**: Tracks the mask backward toward the start of the clip.
- **Confidence Strip**: Visual indicator below the mask row showing tracking confidence.
- **Interactive Drift Correction**: If the tracker drifts, simply drag the mask back to the proper position on the preview at the drifted frame; Drift updates the solve and interpolates smoothly.
