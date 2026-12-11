---
sidebar_position: 6
title: "6. AI Subject Cutouts & Multi-Layer Compositing"
description: "Isolate people and objects without a greenscreen using SAM 2 and RVM, apply frame brush fixes, and sandwich kinetic 3D typography behind subjects."
---

# AI Subject Cutouts & Multi-Layer Compositing

A staple of modern YouTube thumbnails, music videos, and title sequences is the "text-behind-subject" effect: large, bold typography appears physically behind a person walking in the frame without requiring a greenscreen during production.

In this tutorial, you will extract subjects using Drift's neural AI segmenters, apply brush touchups, and construct a multi-layered sandwich composite.

```
Layer Stack Breakdown:
[Track 3] ➔ Cutout Subject (Background removed via AI)
[Track 2] ➔ Bold Animated Typography ("BEHIND THE SCENES")
[Track 1] ➔ Original Background Video (Full scenery)
```

---

## 1. Set Up the Track Sandwich

1. Place your primary video clip onto `Track 1` of the timeline.
2. Select the clip and press **Ctrl+D** (`Cmd+D` on macOS) to duplicate it.
3. Drag the duplicate clip directly upward onto `Track 3`, perfectly aligned with the start of the clip on `Track 1`.
4. Leave `Track 2` completely empty for now — that is where our background title will live.

---

## 2. Extract the Subject with AI Cutout

1. Click the top clip on `Track 3` to select it.
2. In the **Properties panel** on the right, switch to the **Masks** tab (mask icon).
3. Click the **Cut out subject** button (or press **A** to activate the AI mask tool).
4. The **Cut out subject** dialog appears. Choose the appropriate AI backend:

| Backend | Engine | Best For |
|---|---|---|
| **People (automatic)** | RVM (Robust Video Matting) | Human presenters, dancers, vloggers. Runs automatically with zero manual rotoscoping. |
| **Anything (click to pick)** | SAM 2 (Segment Anything) | Vehicles, products, animals, or complex objects. Click the object in the preview to select it. |

5. Under Quality variant, choose **Best quality (ResNet50)** for fine hair detail and clean silhouettes, or **Fast** for rapid playback on laptops.
6. Click **Apply**.
7. Drift processes the video stream. In the preview, the background of `Track 3` vanishes, leaving only the cleanly isolated subject.

---

## 3. Touch Up Edges with Frame Brush Fixes

While AI segmentation is powerful, fast motion or motion blur can occasionally clip a stray finger or earphone. Drift lets you paint surgical, frame-specific corrections:

1. Scrub the playhead to the frame where an edge artifact appears.
2. In the preview toolbar, click the **Mask Brush** tool.
3. Use keyboard shortcuts to control the brush:
   - **[** (Left bracket): Decrease brush radius.
   - **]** (Right bracket): Increase brush radius.
   - **X**: Toggle between **Paint to Add** (green) and **Paint to Erase** (red).
4. Click and paint over the clipped area in the preview. The missing pixels are immediately restored to the matte for that specific frame.
5. If you make a mistake, click the **Clear fix** button in the Masks inspector to restore the AI's default prediction.

---

## 4. Place Animated Typography Behind the Subject

1. In the **Assets panel** (left), switch to the **Text** tab (type icon).
2. Drag a **Title** asset down onto the empty `Track 2` between your two video tracks.
3. Stretch the title clip so its duration matches the video.
4. Double-click the text on the preview viewport to edit the words (e.g. *"EXPLORE"*).
5. In the **Properties panel** ➔ **Text** inspector:
   - Choose a bold, heavyweight display font (such as *Hanken Grotesk 900*, *Impact*, or *Bebas Neue*).
   - Set **Size** to `120 px` or larger so the letters span across the frame.
   - Position the text so it partially intersects the subject's head and shoulders.

Because `Track 3` (the cutout) renders on top of `Track 2` (the text), the letters appear realistically submerged *behind* the subject while remaining clearly visible in front of the background on `Track 1`!

---

## 5. Add Neon Outlines, Glow & Shadows

To give the composite high-production polish:

1. Select the cutout clip on `Track 3`.
2. In the Properties panel, go to **Effects** and click **Add Effect**.
3. Choose **Edge Neon** (or **Stylize Outline**):
   - Set **Color** to an electric cyan (`#00FFFF`) or hot pink (`#FF007F`).
   - Set **Width** to `4 px`.
   - Set **Glow Intensity** to `0.6`.
   
   A futuristic cyberpunk outline now hugs the silhouette of the subject.
4. Add a **Drop Shadow** effect to cast a natural shadow from the subject onto the background text on `Track 2`, creating tangible physical depth.

---

## 6. Alternative: Neural Depth Occlusion

Drift also features built-in 3D depth maps that do not require duplicating tracks:
1. Apply the **Depth Occlude** (`depth.occlude`) effect to any clip.
2. Drift estimates the Z-depth (distance from camera) for every pixel.
3. Any graphic, 3D model, or text layer assigned to the same depth plane will automatically pass behind closer objects and foreground people based on spatial distance!
