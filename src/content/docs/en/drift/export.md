---
sidebar_position: 11
title: Export & rendering
description: "How to export videos in Drift: hardware GPU acceleration, codecs (H.264, HEVC, AV1, ProRes), GIF export, alpha channel transparency, and work area renders."
---

# Export & rendering

Click **Export** in the top header (or press **Ctrl+E** / `Cmd+E`) to open the rendering suite. Drift exports using the exact same compositor as the preview: what you saw and heard during playback is 100% identical to the final file.

![Export video dialog](./assets/export-dialog.avif)

---

## Export Modes

At the top of the dialog, select your delivery format:

| Mode | Format | Typical Application |
|---|---|---|
| **Video** | `.mp4`, `.mov`, `.mkv`, `.webm` | Full audio-video master delivery. |
| **Audio** | AAC, Opus, MP3, AC3, FLAC | Timeline audio mix only. AAC, MP3, and AC3 use `.mp4`; Opus uses `.webm`; FLAC uses `.mkv`. |
| **GIF** | `.gif` | High-quality looping animation for web and messaging. |

---

## Resolution, Scaling & Framerate

- **Downscale**: **Same as project**, or **1080p**, **720p**, or **480p**. A preset that would enlarge the picture is not offered.
- **Frame rate**: **Same as project**, or a listed rate from **23.976 fps** through **240 fps**, including **120 fps**.
- **Work area**: Check **Export work area only** to render between the In (`I`) and Out (`O`) points. The label includes those times.

---

## Hardware GPU Acceleration

Drift automatically queries your hardware silicon for dedicated hardware encoders:

- **NVENC**: NVIDIA. Codec labels look like **H.264 (NVIDIA)**.
- **Intel Quick Sync (QSV)**: Intel. Labels look like **H.264 (Intel)**.
- **AMD AMF**: AMD. Labels look like **H.264 (AMD)**.
- **VA-API**: Linux. Labels look like **H.264 (VAAPI)**.
- **VideoToolbox**: Apple. Labels look like **H.264 (VideoToolbox)**.

When active, the dialog displays: **Hardware-accelerated export: [Codec Name]**.

---

## Advanced Video & Audio Encoders

Expand **Advanced** for granular codec and bitstream configuration:

### Video Encoders
- **H.264 / AVC**: Universal playback compatibility across every device and browser.
- **H.265 / HEVC**: Superior compression efficiency for 4K video with 50% lower file size.
- **AV1 (SVT-AV1)**: Open, royalty-free next-generation web video format.
- **ProRes** and **ProRes 4444**: **ProRes 4444** keeps an alpha plane and uses `.mov`.
- **VP9** and **VP9 (alpha)**: WebM. **VP9 (alpha)** keeps an alpha plane.

### Rate Control Modes
- **Constant Quality (RF / CRF)**: Allocates bits dynamically to maintain visual quality regardless of scene complexity.
  - **RF 16 – 18**: Visually lossless master delivery.
  - **RF 21 – 23**: Recommended web standard balancing quality and file size.
- **Target Bitrate (kbps)**: Hard target average bitstream rate (e.g. `12000 kbps` for 1080p; `35000 kbps` for 4K).

### Audio Encoders
- **AAC**: Universal standard for MP4 containers (`192 kbps` default).
- **Opus**: Supreme efficiency for WebM containers.
- **FLAC**: Lossless. The container is `.mkv`.
- **MP3**: Uses `.mp4`.
- **AC3**: Uses `.mp4`.

---

## Transparent Video Export (Alpha Channel)

If you created animated lower thirds, animated subscriber stickers, or title bugs and want to export them with a transparent background:

1. Set the project background to **Transparent** under **Settings → Preview**. The preview draws a checkerboard.
2. In the Export dialog, expand **Advanced** and choose **ProRes 4444** (`.mov`) or **VP9 (alpha)** (`.webm`).
3. The dialog then says **Keeps a transparent canvas. Set the project background to Transparent so holes stay empty.**
4. Click **Export**.

---

## Background Rendering

Exporting runs in the background. The header shows **Export in progress** with a percent. Click it to view the export.
