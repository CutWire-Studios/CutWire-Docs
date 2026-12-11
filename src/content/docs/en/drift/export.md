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
| **Audio** | `.mp3`, `.wav`, `.aac`, `.flac` | Standalone podcast, soundtrack, or audio stem export. |
| **GIF** | `.gif` | High-quality looping animation for web and messaging. |

---

## Resolution, Scaling & Framerate

- **Downscale**: Export at full project size, or select a downscaled delivery preset (**1080p**, **720p**, **480p**) that scales cleanly without upscaling artifacts.
- **Frame Rate**: Match project rate (`24`, `30`, `60 fps`), or export at high frame rates (`120 fps` or higher) to pull extra intermediate frames from high-framerate source rushes for ultra-smooth slow motion.
- **Work Area Only**: Check **Export In/Out Range Only** to render an isolated section of the timeline between In (`I`) and Out (`O`) points rather than the entire project.

---

## Hardware GPU Acceleration

Drift automatically queries your hardware silicon for dedicated hardware encoders:

- **NVENC**: NVIDIA GeForce & RTX graphics cards (ultra-fast NVENC H.264 and HEVC).
- **Intel QuickSync Video (QSV)**: Intel Core CPUs and Intel Arc discrete GPUs.
- **VA-API**: Linux AMD Radeon and Intel GPUs.
- **Apple VideoToolbox**: Hardware encoding on Apple Silicon (M1/M2/M3/M4).

When active, the dialog displays: **Hardware-accelerated export: [Codec Name]**.

---

## Advanced Video & Audio Encoders

Expand **Advanced** for granular codec and bitstream configuration:

### Video Encoders
- **H.264 / AVC**: Universal playback compatibility across every device and browser.
- **H.265 / HEVC**: Superior compression efficiency for 4K video with 50% lower file size.
- **AV1 (SVT-AV1)**: Open, royalty-free next-generation web video format.
- **Apple ProRes (422 / 4444)**: Visually lossless intra-frame studio master format.
- **VP9**: WebM container support for modern web video.

### Rate Control Modes
- **Constant Quality (RF / CRF)**: Allocates bits dynamically to maintain visual quality regardless of scene complexity.
  - **RF 16 – 18**: Visually lossless master delivery.
  - **RF 21 – 23**: Recommended web standard balancing quality and file size.
- **Target Bitrate (kbps)**: Hard target average bitstream rate (e.g. `12000 kbps` for 1080p; `35000 kbps` for 4K).

### Audio Encoders
- **AAC**: Universal standard for MP4 containers (`192 kbps` default).
- **Opus**: Supreme efficiency for WebM containers.
- **FLAC**: Lossless uncompressed 24-bit audio mastering.
- **MP3**: Universal compatibility.

---

## Transparent Video Export (Alpha Channel)

If you created animated lower thirds, animated subscriber stickers, or title bugs and want to export them with a transparent background:

1. In project canvas settings, set the canvas background to **Transparent (Checkerboard)**.
2. In the Export dialog, expand Advanced and choose a codec supporting alpha:
   - **Apple ProRes 4444** (`.mov`)
   - **WebM VP9 with Alpha** (`.webm`)
3. Check **Keep transparent canvas**.
4. Click **Export**. The rendered video file can be dropped over footage in any NLE with perfect transparency!

---

## Background Rendering

Exporting runs asynchronously in the background. A non-blocking progress indicator appears in the editor header, allowing you to review other projects or monitor export time remaining.
