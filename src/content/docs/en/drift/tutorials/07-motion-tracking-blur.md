---
sidebar_position: 7
title: "7. AI Motion Tracking, Privacy Blur & Object Pinning"
description: "Track moving subjects in Drift: censor moving faces or license plates with tracked blur, and pin floating graphic callouts and text that follow the action."
---

# AI Motion Tracking, Privacy Blur & Object Pinning

Whether you are blurring a license plate in a vlog, censoring sensitive documents on a laptop screen, or pinning a floating graphic marker above a sports player, **AI Motion Tracking** eliminates tedious frame-by-frame manual keyframing.

In this tutorial, you will track moving objects, apply a one-click privacy blur, and anchor animated text to follow movement across the scene.

---

## 1. Open the Masking & Tracking Workspace

1. In the header, open **Everyday** and choose **Masking & Tracking**. It has no `Alt+number`. See [Masking & Tracking](../workspaces/masking-and-tracking).
2. **Assets** (Media tab) is on the left, **Preview** is in the center, and the right side is **Masking** (with **Effects · Inspector** behind it) above **Tracking**. The **Timeline** is along the bottom.

---

## 2. Track a Moving Subject with a Mask

Suppose you need to blur a moving face or license plate:

1. Scrub the playhead to the frame where the face first enters the shot.
2. In the **Properties panel** ➔ **Masks** inspector, click **Add Mask** and choose **Circle** (for faces) or **Rectangle** (for license plates).
3. In the preview viewport, drag and resize the mask outline until it covers the target object.
4. Set **Solve Mode** in the mask details row:
   - **Position**: For objects maintaining constant size and angle.
   - **Position + Size (Translate + Scale)**: For subjects walking towards or away from the camera.
   - **Perspective**: For flat surfaces tilting in 3D (e.g. computer screens or signs).

### Running the Tracker
Use Drift's dedicated tracking hotkeys:

| Shortcut | Action |
|---|---|
| **Ctrl + T** (`Cmd+T`) | Track Forward from current playhead to the end of the clip |
| **Ctrl + Shift + T** | Track Backward from playhead to the beginning of the clip |
| **Ctrl + Shift + Right** | Step track forward by exactly 1 frame |
| **Ctrl + Shift + Left** | Step track backward by exactly 1 frame |

Press **Ctrl+T**. The optical tracking algorithm calculates motion vectors frame by frame, and the mask follows the subject across the screen.

---

## 3. Review the Confidence Strip & Correct Drift

Under the mask row, Drift displays a color-coded **Confidence Strip**:
- **Bright Green**: High-confidence tracking lock.
- **Amber / Red**: Lower confidence, usually caused by sudden occlusion, extreme motion blur, or rapid lighting changes.

### Fixing Drifted Frames
If the mask wanders off target during a sudden camera whip:
1. Scrub the playhead to the point on the confidence strip where drift began.
2. In the preview viewport, simply click and drag the mask back onto the face.
3. Drift records a manual anchor point at that frame.
4. Press **Ctrl+T** again. Drift re-tracks forward from your manual correction with perfect alignment!

---

## 4. One-Click Privacy Blur or Pixelate

Once the mask tracks the subject, censoring it takes a single click:

1. In the mask row inside the Properties panel, look for the action buttons at the bottom of the section.
2. Click **Blur this area** or **Pixelate this area**.
3. Drift automatically executes three complex compositing steps in one instant:
   - Creates a linked **Adjustment Layer** over the clip.
   - Assigns a Gaussian Blur or Mosaic Pixelate shader to the layer.
   - Transfers the mask shape and all associated tracker motion paths onto the adjustment layer.
4. Adjust the **Blur Radius** or **Pixel Size** slider to your preferred censorship density.

The blurred patch now follows the subject flawlessly throughout the shot.

---

## 5. Pin Floating Text or Stickers ("Follow an Object")

You can also make graphic overlays, arrows, and name tags track objects in the video beneath them:

1. In the **Assets panel**, switch to the **Text** tab and drag a title onto `Track 2` directly above your video clip.
2. Type a label (e.g. *"Player 1"* or *"Target Car"*).
3. Click the text clip on `Track 2` to select it.
4. Look at the **Tracking Panel** on the left. Because a graphic clip is selected, the panel offers:
   - **Follow an object in video below**.
5. Click **Click to pick object**, then click the car or player in the preview viewport.
6. Press **Ctrl+T** to track forward.
7. Click **Attach**.

Drift binds the X and Y coordinates of the text layer to the optical tracker on the underlying video. When you press **Space** to play, the floating title moves and scales in lockstep with the subject!
