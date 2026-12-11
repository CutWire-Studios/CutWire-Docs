---
sidebar_position: 14
title: Multicam editing & live camera switching
description: "Synchronize multi-camera interviews and podcasts, perform live camera angle switching with Drift's Multicam engine, and flatten the cut."
---

# Multicam editing & live camera switching

When shooting podcasts, interviews, musical performances, or live events with two or more cameras, Drift's **Multicam Editor** allows you to monitor all angles simultaneously and switch camera cuts live during playback.

---

## 1. Preparing and Syncing Camera Angles

1. Import all camera angle video files into your project.
2. Stack each camera angle on a separate video track on the timeline, perfectly aligned:
   - **Track 1**: Camera A (Wide master shot)
   - **Track 2**: Camera B (Host close-up)
   - **Track 3**: Camera C (Guest close-up)
   - **Audio Track**: Master studio microphone recording
3. Synchronize the tracks:
   - Find a sharp visual and audio event (such as a clapperboard clap, hand clap, or loud consonant).
   - Press **M** to drop a bookmark marker on that waveform spike.
   - Slide the clips until their visual and audio peaks align with the marker.
   - Press **Space** to confirm that lips and speech match across all angles without echo.

---

## 2. Opening the Multicam Window (`Ctrl+Shift+C`)

1. Select the stacked camera clips across your tracks.
2. Press **Ctrl+Shift+C** (`Cmd+Shift+C` on macOS), or select **Tools ➔ Multicam** from the top menu.
3. The **Multicam Window** opens:
   - The primary display subdivides into a multi-camera monitor showing Camera A, Camera B, and Camera C playing simultaneously in sync.
   - The currently active camera angle is highlighted with a bold colored border.

---

## 3. Live Switching During Playback

Cut between camera angles in real time as dialogue unfolds:

1. Click **Play** (or press **Space**).
2. As the conversation progresses:
   - Press **1** on your keyboard (or click the Camera 1 tile) for the wide shot.
   - Press **2** when the host begins speaking.
   - Press **3** when the guest responds.
3. Drift records cut points at the exact frame you trigger each switch.
4. **Fixing Mistakes**: If you switched a second too late, pause playback, scrub the playhead back, and press the correct number key to overwrite the cut point.

---

## 4. Committing the Cut to the Timeline

When you finish your switching pass:

- **Save combined**: Flattens the entire multi-camera performance into a single master track on `Track 1`, trimming and stitching the selected camera sections together seamlessly.
- **Save as separate tracks**: Keeps all original tracks intact, blading the non-active segments so you can roll and ripple edits manually later.
- Click **Save combined** to update your timeline with the finished cut!
