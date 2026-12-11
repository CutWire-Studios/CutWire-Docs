---
sidebar_position: 11
title: AI motion tracking & object follow
description: "Master Drift's AI motion tracking engine: point tracking, planar tracking, bidirectional solves, confidence strips, mask tracking, and graphic pinning."
---

# AI motion tracking & object follow

Motion tracking calculates optical pixel vectors across frames, allowing masks, graphic overlays, text callouts, and adjustment layers to lock onto and follow moving people and objects throughout a shot.

![Trackers with Track whole clip](../assets/tracking-panel.avif)

---

## Tracking Solve Modes

When tracking an object, choose the solve mode that best matches how the object moves:

| Solve Mode | Tracks | Best For |
|---|---|---|
| **Position (Translate)** | Horizontal and vertical (X/Y) translation. | Distant subjects, lateral runners, horizontal pans. |
| **Position + Rotation** | X/Y translation + angular rotation. | Tilting faces, spinning wheels, leaning bikes. |
| **Position, Rotation + Size** | X/Y translation + rotation + scaling. | Subjects walking toward or away from the camera. |
| **Perspective (Planar)** | 4-point corner pin perspective warping. | Tilting smartphone screens, billboards, license plates. |

---

## Keyboard Shortcuts for Tracking

Drift provides dedicated hotkeys for tracking:

| Shortcut | Action |
|---|---|
| **Ctrl + T** (`Cmd+T`) | **Track Forward**: Tracks from the current playhead position forward to the end of the clip. |
| **Ctrl + Shift + T** | **Track Backward**: Tracks from the current playhead backward to the start of the clip. |
| **Ctrl + Shift + Right** | **Track One Frame Forward**: Steps the optical solver forward by exactly 1 single frame. |
| **Ctrl + Shift + Left** | **Track One Frame Backward**: Steps the optical solver backward by exactly 1 single frame. |

---

## Mask Tracking (Tracking Inside Mask Rows)

To attach a mask to a moving object:

1. Open **Masking & Tracking** from **Everyday** in the header. It has no `Alt+number`. The layout is on [Masking & Tracking](../workspaces/masking-and-tracking). Or select a clip and open **Properties ➔ Masks**.
2. Create or select a mask (Rectangle, Circle, Polygon, or AI cutout).
3. In the mask row details, you will see the **Track back**, **Track both ways**, and **Track forward** buttons.
4. Click **Track forward** (or press **Ctrl+T**).
5. Drift computes the motion path and anchors the mask to the target.

### The Confidence Strip & Interactive Corrections
Directly beneath each tracked mask row is a **Confidence Strip**:
- **Bright Green**: High-confidence feature lock.
- **Amber / Red**: Lower confidence, typically caused by rapid camera whips, extreme motion blur, or temporary occlusion.

**Correcting Drift**:
If the mask strays off-target at any point:
1. Scrub the playhead to the frame where drift occurred.
2. In the preview viewport, simply drag the mask back onto the subject.
3. Drift records a manual anchor at that frame.
4. Press **Ctrl+T** to resume tracking forward; Drift interpolates seamlessly from your manual correction!

---

## "Follow an Object" from Text, Stickers & Overlays

To pin a floating title, arrow sticker, or picture-in-picture image to a moving object in the video below it:

1. Drag your text title or sticker onto a track directly above the video clip on the timeline.
2. Click the text or sticker clip to select it.
3. Look at the **Tracking Panel** on the left:
   - Notice the button: **Follow an object in video below**.
4. Click **Click to pick object**.
5. In the preview viewport, click the player, vehicle, or item the graphic should follow.
6. Press **Ctrl+T** to track the motion forward.
7. Click **Attach**.

Drift binds the transform coordinates of the overlay clip to the optical tracker on the video below. As the subject moves, scales, and turns, the graphic stays permanently pinned to it!

---

## Managing Trackers & Keyframes

In the **Tracking Panel**:
- **Re-apply**: Updates all attached clips and masks if you re-solve or extend the tracking path.
- **Delete Tracker**: When deleting a tracker driving clips or masks, Drift asks whether you wish to:
  - Keep the generated keyframes as regular editable animation curves.
  - Or remove the keyframes entirely.
