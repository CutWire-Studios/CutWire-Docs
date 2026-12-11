---
sidebar_position: 8
title: Cutouts, masks & segmentation
description: "Isolate subjects and shapes in Drift: SAM 2 and RVM neural cutouts, per-frame brush fixes, polygon rotoscoping, and one-click tracked blur."
---

# Cutouts, masks & segmentation

Drift provides a complete masking and segmentation suite: geometric vector masks, freehand polygon rotoscoping, state-of-the-art neural AI subject cutouts, per-frame brush fixes, and one-click privacy blur.

![Cutouts properties tab](../assets/cutouts.avif)

---

## 1. Geometric & Vector Masks

To isolate or shape an area on any visual clip (video, image, or adjustment layer):

1. Select the clip on the timeline and open **Properties ➔ Masks**.
2. Click **Add Mask** and choose a mask type:

| Shape Type | Shortcut | Usage |
|---|---|---|
| **Rectangle** | — | Boxes, signs, screens, and lower thirds. |
| **Circle / Ellipse** | — | Faces, spotlights, and circular vignettes. |
| **Polygon / Polyline** | `P` | Click anchor points around complex irregular objects; press **Enter** to close the shape. |
| **Brush Mask** | `A` | Freehand drawing with adjustable brush radius (`[` and `]`). |

### Mask Properties
- **Feather**: Softens the mask boundary from sharp cut to smooth atmospheric falloff (`0 px` to `200 px`).
- **Opacity**: Master transparency of the masked area.
- **Expansion**: Uniformly expands or contracts the mask boundary outward or inward.
- **Invert**: Flips the matte so the inside becomes transparent and the outside remains visible.

> [!TIP]
> Enable **Keep mask handles up** in the preview options menu (`⋯`) if you want the mask outlines to remain visible on the preview even when you click away to another clip!

---

## 2. AI Neural Subject Cutouts

Drift eliminates greenscreens by leveraging two cutting-edge neural segmentation backends:

1. Select your video clip and click **Cut out subject** in the Masks inspector (or press **A** in AI mode).
2. The **Cut out subject** dialog opens. Select your AI engine:

### RVM (Robust Video Matting) — People Automatic
- Specifically trained on human matting.
- Requires zero clicking: automatically detects faces, hair, clothing, and limbs across the entire clip.
- Variants:
  - **Best quality (ResNet50)**: Superior strand-level hair preservation and motion blur matting.
  - **Fast (MobileNetV3)**: Optimized for fast rendering on laptops and portable devices.

### SAM 2 (Segment Anything Model 2) — Click to Pick
- Universal segmenter capable of isolating any visual entity (cars, animals, furniture, clothing, sports balls).
- **Left-Click** on the preview to add positive inclusion points (green dots).
- **Right-Click** to add exclusion points (red dots) for background elements.
- SAM 2 automatically propagates the mask forward and backward through time.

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
5. If you want to undo your brush stroke, click **Clear fix** in the inspector to restore the default AI matte.

---

## 4. One-Click "Blur This Area" / "Pixelate This Area"

Censoring a face, credit card, license plate, or computer monitor is a one-click operation in Drift:

1. Create a mask over the object you wish to censor.
2. (Optional) Run the motion tracker so the mask follows the moving object across the frame.
3. In the mask row inside the Properties panel, click **Blur this area** or **Pixelate this area**.
4. Drift automatically:
   - Moves the mask shape onto a linked **Adjustment Layer**.
   - Applies a GPU Gaussian Blur or Mosaic Pixelate effect.
   - Preserves any optical motion tracking paths attached to the mask!
5. Use the **Blur Radius** or **Pixel Size** slider to adjust censorship intensity.

---

## 5. Mask Motion Tracking

Every mask row in Drift includes built-in optical motion tracking:
- **Track Forward (`Ctrl+T`)**: Tracks the mask ahead in time from the playhead.
- **Track Backward (`Ctrl+Shift+T`)**: Tracks the mask backward toward the start of the clip.
- **Confidence Strip**: Visual indicator below the mask row showing tracking confidence.
- **Interactive Drift Correction**: If the tracker drifts, simply drag the mask back to the proper position on the preview at the drifted frame; Drift updates the solve and interpolates smoothly.
