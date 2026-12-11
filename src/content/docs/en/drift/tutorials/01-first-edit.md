---
sidebar_position: 1
title: "1. Your First Edit from Scratch"
description: "Learn the core editing workflow in Drift: project setup, importing media, rough cut assembly, trimming, adding music, and exporting."
---

# Your First Edit from Scratch

This tutorial walks you through creating your first complete video project in Drift — from an empty window to a finished, exported video ready to share.

```
Workflow overview:
[Create Project] ➔ [Import Media] ➔ [Assemble on Timeline] ➔ [Trim & Ripple] ➔ [Add Audio] ➔ [Export]
```

---

## 1. Create a Project and Choose a Canvas

![The Edit workspace with mock footage on the timeline](../assets/tutorial-01-workspace.avif)

When you launch Drift or press **Ctrl+N** (`Cmd+N` on macOS), the **Choose your video layout** dialog appears:

1. Select your target platform from the left rail:
   - Choose **YouTube** ➔ **YT Video (16:9)** for widescreen desktop video.
   - Or choose **Decide later** if you want Drift to match the aspect of your first imported clip.
2. Select your resolution tier: **1080p** (recommended for general web use) or **4K**.
3. Click **Continue**.

Drift opens the default **Edit** workspace with four primary panels:
- **Assets panel (Left)**: Where media, text, effects, and transitions live.
- **Preview viewport (Center)**: The compositor display showing exactly what you edit.
- **Properties inspector (Right)**: Context-aware controls for whatever clip is selected.
- **Timeline (Bottom)**: Multi-track sequencer where your edit comes together.

---

## 2. Import Your Media Files

1. Look at the **Assets panel** on the far left. Ensure the top **Media** tab (filmstrip icon) is selected.
2. Add your files in either of two ways:
   - Click the **Import** button at the top of the panel and select your video and audio files.
   - Or drag media files directly from your system file manager into the Assets panel.
3. Your imported clips appear in the bin as thumbnail cards showing clip duration and format.

> [!TIP]
> You can create folders in your bin to separate A-Roll (talking head), B-Roll (cutaways), and Music by right-clicking empty space in the Media tab and selecting **New folder**.

---

## 3. Assemble Footage on the Timeline

1. Click and drag your main talking-head clip from the **Media tab** down onto the timeline's primary track (`Track 1`).
2. Press **Space** to start playback. Watch the preview in the center. Press **Space** again to pause.
3. Drag the playhead (the vertical yellow cursor) along the ruler to scrub to any moment.
4. Drag a second clip from the Media tab and drop it directly after the first clip. With **Snapping** enabled (magnet icon on the timeline toolbar), the clip automatically clicks flush against the tail of the first clip.

---

## 4. Cut and Trim the Rough Edit

Removing awkward pauses, false starts, and mistakes is fast using Drift's cut keys:

### Method A: Split and Delete
1. Scrub the playhead to the exact moment where a mistake begins.
2. Press **S** (or switch to the Blade tool with **B** and click the clip). The clip splits into two segments.
3. Scrub past the mistake to where the good take resumes, and press **S** again.
4. Switch back to the Select tool (**V**), click the unwanted middle segment, and press **Delete**.

### Method B: Ripple Trim (Fastest)
Instead of splitting twice and deleting, use Drift's one-touch ripple trims:
- **Q (Ripple Trim Left)**: Trims the clip from its beginning up to the playhead and automatically pulls all subsequent clips to the left, closing the gap.
- **W (Ripple Trim Right)**: Trims the clip from the playhead to its end and closes the gap.

```
Before Q: [ Bad take | Playhead | Good speech .............. ]
After Q:  [ Playhead | Good speech ......................... ] (Gap closed instantly)
```

---

## 5. Add Cutaways (B-Roll)

To illustrate what the speaker is discussing:
1. Drag a secondary video clip from the **Media tab** and drop it onto `Track 2` directly above `Track 1`.
2. Position it over the section of speech where the cutaway should appear.
3. Drag the right edge of the B-roll clip on the timeline to shorten or lengthen its on-screen duration.

Because `Track 2` sits above `Track 1`, the preview displays the B-roll footage while maintaining the continuous audio of the speaker on `Track 1`.

---

## 6. Add Background Music & Adjust Audio

1. In the **Media tab**, locate your background music file (`.mp3` or `.wav`).
2. Drag it onto an audio track beneath your video tracks.
3. Click the music clip on the timeline to select it.
4. Look at the **Properties panel** on the right side of the screen and switch to the **Audio** tab (speaker icon).
5. Lower the **Volume** slider from `1.00` down to `0.15` – `0.20` so the music sits gently under the dialogue.
6. To fade the music out smoothly at the end:
   - In the **Speed & Fade** tab (or Audio inspector), adjust **Fade out** to `2.0 s`.

---

## 7. Export Your Finished Video

1. Look at the top-right header and click the **Export** button (or press **Ctrl+E** / `Cmd+E`).
2. The **Export Dialog** opens:
   - **Mode**: Ensure **Video** is selected.
   - **Resolution / Downscale**: Keep **Original (1080p)**.
   - **Frame rate**: Defaults to your project's frame rate (e.g., `30 fps` or `60 fps`).
3. (Optional) Expand **Advanced** if you want to verify that hardware GPU encoding is active (such as NVENC, QuickSync, or VA-API).
4. Click **Export**, choose where to save your `.mp4` file, and name it.
5. A non-blocking export progress bar appears in the header. Drift exports with 100% WYSIWYG fidelity — what you heard and saw in the preview is exactly what renders.

Once complete, open the file in your media player to review your first completed edit!
