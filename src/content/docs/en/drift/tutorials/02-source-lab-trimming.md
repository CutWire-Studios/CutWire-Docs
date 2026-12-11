---
sidebar_position: 2
title: "2. Ingesting & Trimming with Source Lab"
description: "Master Drift's high-speed Source Lab: review raw rushes with JKL shuttle, tag favorite ranges, run scene detection, normalize audio, and stream-copy subclips."
---

# Ingesting & Trimming with Source Lab

When working with long camera takes, podcasts, or action recordings, dragging hours of raw footage directly onto your timeline clutters your workspace. Drift's **Source Lab** is a dedicated ingestion and pre-editing environment designed to log, trim, enhance, and subclip raw assets before editing.

---

## 1. Enter the Source Lab Workspace

![The Sources bin in Source Lab](../assets/tutorial-02-bin.avif)

To open Source Lab:
1. In the top editor header, click the **Workspace** switcher (next to the project title) and choose **Source Lab**.
2. Or use the keyboard shortcut: press **Alt+3** (default preset).

Source Lab reorganizes your screen into a professional logging suite:
- **Sources Bin (Left)**: Your imported source media files.
- **Source Viewer (Center-Top)**: High-precision player displaying timecode, transport controls, and zoom.
- **Trim Strip (Center-Bottom)**: Dual-layer strip featuring an overview timeline, a zoomed filmstrip, and a synchronized audio waveform.
- **Ranges & Markers (Bottom-Left)**: Catalog of marked subclips and tagged sections.
- **Process & Output (Right)**: Pre-processing tools (crop, normalize, stabilize, denoise, upscale) and export options.

---

## 2. Navigate Footage with JKL Shuttle

Source Lab provides broadcast-standard tape shuttle controls:

| Key | Action | Behavior |
|---|---|---|
| **L** | Shuttle Forward | Press once for 1× speed; press repeatedly for 2×, 4×, 8× fast-forward. Audio maintains pitch! |
| **K** | Pause / Stop | Halts playback immediately. |
| **J** | Shuttle Reverse | Press once for 1× reverse; press repeatedly for 2×, 4×, 8× rewind. |
| **Left / Right** | Frame Step | Moves backward or forward by exactly one single frame. |
| **Shift + Left / Right** | Second Jump | Skips backward or forward by 1 second. |

To jump directly to a specific timestamp, click the **Timecode field** beneath the viewer (e.g. `00:04:12.15`), type the target timecode, and press **Enter**.

---

## 3. Mark Subclip Ranges & Tag Takes

![The Source Lab trim strip](../assets/tutorial-02-trim.avif)

As you review your footage, log the usable segments:

1. Shuttle to where the usable action begins, and press **I** to set the **Mark In** point.
2. Shuttle to where the action ends, and press **O** to set the **Mark Out** point.
3. The selected span lights up on the trim strip.
4. In the **Ranges** panel on the left, tag the range:
   - Click **Favorite** (Star icon): Marks this span as a keeper.
   - Click **Reject** (Trash/X icon): Flags a ruined take so you do not accidentally pull it later.
   - Click **Add Marker** (**M**): Drops a persistent cue marker with custom notes (e.g., *"Best smile"* or *"Camera shake begins here"*).

Repeat this across the clip to extract multiple distinct subclips from a single long recording.

---

## 4. Run Automated Scene Detection

If you have an uninterrupted recording containing multiple camera stops or edits:
1. Look at the bottom of the **Sources Bin**.
2. Click **Detect Scenes**.
3. Drift analyzes visual transitions and cut-points across the entire file.
4. Within seconds, the file is automatically subdivided into numbered scene markers on the trim strip and listed under the **Scenes** tab in your Assets panel.

---

## 5. Pre-Process and Clean the Source

![The Process panel](../assets/tutorial-02-process.avif)

Before bringing the footage to your timeline, you can fix common capture issues in the **Process panel** (right side):

### Reframe & Crop
Select a preset aspect ratio (e.g., 9:16 or 1:1) from the **Reframe** dropdown to crop horizontal camera footage for vertical consumption without distortion.

### Audio Normalization
Under **Audio Processing**:
- Toggle **Loudness Normalization**.
- Choose target standard: **BS.1770 / EBU R128 (-14 LUFS)** for modern web and streaming platforms.
- Drift automatically applies non-destructive gain compensation so dialogue levels match across clips.

### Video Stabilization & Denoise
- Click **Stabilize**: Eliminates handheld micro-jitter and walking shake using gyro or optical flow algorithms.
- Click **Remove Noise**: Cleans sensor grain in low-light clips using GPU filtering.

### AI Super-Resolution / Upscaling
If you are working with archival 720p footage and need 4K output:
1. Open the **Enhance** section.
2. Select an AI upscaling model (e.g., Fast Real-ESRGAN or Compact).
3. Drag the **A/B Compare slider** across the viewer to inspect side-by-side sharpness against the original frame.

---

## 6. Send to Timeline or Lossless Stream-Copy Export

![The Output panel](../assets/tutorial-02-output.avif)

When your ranges and processing recipes are ready, choose your delivery path in the **Output panel**:

### Option 1: Add as Copy to Project Bin
Click **Add as Copy**. The marked subclips appear in your project's **Media** tab as independent assets ready to drag onto your editing timeline.

### Option 2: Replace in Bin
Click **Replace in Bin**. If any portion of this raw footage is already sitting on your timeline, Drift automatically rebases those timeline clips onto the newly stabilized or normalized result without disturbing your cut points.

### Option 3: Fast Lossless Stream-Copy Export
If you simply want to trim a 10 GB file down to a 500 MB clip without losing quality or waiting for re-encoding:
1. In the **Export** tab of the Process panel, set Mode to **Stream Copy**.
2. Click **Export Trimmed File**.
3. Because video frames are copied bit-for-bit directly from the container without recompressing, the file exports in just a few seconds!
