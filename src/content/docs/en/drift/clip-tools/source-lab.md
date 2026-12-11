---
sidebar_position: 13
title: Source Lab (Ingestion, Pre-Processing & Stream-Copy)
description: "Complete guide to Drift's Source Lab: frame-accurate JKL shuttle, subclip logging, scene detection, audio normalization, AI upscaling, and lossless stream-copy trimming."
---

# Source Lab (Ingestion, Pre-Processing & Stream-Copy)

Working with hours of raw footage directly on the timeline clutters your project. **Source Lab** is Drift's dedicated source viewer and pre-processing suite designed to review, log, stabilize, normalize, and subclip raw assets before editing.

---

## 1. Opening Source Lab (`Alt+3`)

1. In the editor header, click the **Workspace Switcher** and select **Source Lab** (or press **Alt+3**).
2. Alternatively, double-click any video or audio asset in your **Media** library bin.

The interface organizes into a professional logging and mastering suite:
- **Sources Bin (Left)**: Imported media assets and subclips.
- **Source Viewer (Center-Top)**: Frame-accurate player with timecode entry and zoom.
- **Trim Strip (Center-Bottom)**: Dual-layer trim strip (overview timeline on top, zoomed filmstrip and waveform below).
- **Ranges & Markers (Bottom-Left)**: Tagged subclips, favorites, and scene cuts.
- **Process & Output (Right)**: Normalization, stabilization, upscaling, and stream-copy export.

---

## 2. Navigating Footage with JKL Shuttle

Source Lab features broadcast-standard tape shuttle controls:

| Key | Function | Behavior |
|---|---|---|
| **L** | Shuttle Forward | 1× speed; press repeatedly for 2×, 4×, 8×, 16× fast-forward. Audio maintains vocal pitch at all speeds! |
| **K** | Pause | Halts playback immediately. |
| **J** | Shuttle Reverse | 1× reverse; press repeatedly for 2×, 4×, 8×, 16× rewind. |
| **Left / Right** | Frame Step | Steps backward or forward by exactly 1 single frame. |
| **Shift + Left / Right** | Second Jump | Skips backward or forward by 1 second. |

To jump directly to a specific timestamp, click the **Timecode Display** beneath the viewer (e.g. `00:03:14:18`), type your numbers, and press **Enter**.

---

## 3. Subclip Ranges & Tagging

Log usable segments from long camera takes:

1. Shuttle to where the action begins and press **I** (**Mark In**).
2. Shuttle to where the action ends and press **O** (**Mark Out**).
3. The selected span lights up on the trim strip.
4. Tag the marked range:
   - **Favorite (Star Icon)**: Marks the range as a primary take.
   - **Reject (X / Trash Icon)**: Flags unusable takes so they are not accidentally brought to the timeline.
   - **Add Marker (`M`)**: Drops a persistent cue marker with custom descriptive notes.

---

## 4. Automated Scene Detection

To break down an uninterrupted recording with multiple shots:
1. In the **Sources Bin**, click **Detect Scenes**.
2. Drift analyzes pixel color and motion differences between frames.
3. Every detected cut point is marked on the trim strip and listed as an independent subclip ready for editing.

---

## 5. Source Lab Pre-Processing Suite

Before placing footage onto your timeline, fix capture flaws in the **Process Panel** (right side):

### Reframe & Crop Presets
Crop horizontal 16:9 camera video into vertical 9:16 or square 1:1 format without distortion.

### Audio Normalization
- Enable **Loudness Normalization**.
- Choose target standard: **BS.1770 / EBU R128 (-14 LUFS)**.
- Drift computes non-destructive gain compensation so dialogue volume matches across all clips.

### Video Stabilization & Denoise
- **Stabilize**: Eliminates handheld micro-jitter and walking shake using gyro or optical flow smoothing.
- **Remove Noise**: Cleans sensor grain in low-light clips using GPU filtering.

### AI Super-Resolution & Upscaling
Enhance archival or 720p footage up to 4K:
- Select an AI upscaling neural model.
- Drag the **A/B Compare Slider** across the viewer to inspect side-by-side sharpness against the original frame in real time.

---

## 6. Output Pipeline: Replace in Bin vs. Stream-Copy

When your subclip ranges and processing recipes are ready, choose your delivery option in the **Output Panel**:

### Option 1: Replace in Bin
Rebases any timeline clips already pointing to this footage onto the newly stabilized or normalized result. All your cut points, effects, and transitions remain intact!

### Option 2: Add as Copy
Adds the trimmed subclips to your project's **Media** library bin as independent assets ready to drag onto the timeline.

### Option 3: Lossless Stream-Copy Export
If you want to save a trimmed clip without re-encoding or losing quality:
1. Under Output Mode, select **Stream Copy**.
2. Click **Export Trimmed File**.
3. Because video frames are copied bit-for-bit directly from the container without recompression, a 10 GB file trims and exports in **under 3 seconds** with 100% original quality!
