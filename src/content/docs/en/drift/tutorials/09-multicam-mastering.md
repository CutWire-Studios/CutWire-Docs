---
sidebar_position: 9
title: "9. Multicam Editing & High-End Mastering"
description: "Synchronize multi-camera interviews and podcasts, perform live camera angle switching with Drift's Multicam engine, and master exports with GPU acceleration and alpha channels."
---

# Multicam Editing & High-End Mastering

When filming podcasts, live events, musical performances, or sit-down interviews, you will frequently shoot with two or more cameras simultaneously (e.g. Host Wide, Guest Close-Up, Room Shot). Drift's **Multicam Editor** lets you sync angles and switch camera cuts live during playback, just like a live broadcast television switcher.

---

## 1. Arrange and Synchronize Camera Angles

1. Import all camera angle recordings and external audio files into your **Media** library.
2. Stack each camera on a separate video track on the timeline:
   - **Track 1**: Camera A (Wide angle)
   - **Track 2**: Camera B (Host close-up)
   - **Track 3**: Camera C (Guest close-up)
   - **Audio Track**: Studio microphone master mix
3. Synchronize the angles:
   - Scrub to a sharp visual and audio event (such as a clapperboard snap, hand clap, or loud consonant).
   - Press **M** to drop a bookmark marker on that peak.
   - Slide the clips horizontally until their waveforms align with the marker.
   - Press **Space** to verify that lips and dialogue match across all three tracks with zero echo.

---

## 2. Launch the Multicam Editor

1. Highlight the stacked clips across the tracks.
2. In the top menu, choose **Tools ➔ Multicam**, or press **Ctrl+Shift+C** (`Cmd+Shift+C` on macOS).
3. The **Multicam Window** opens over the editor:
   - The main viewer subdivides into a synchronized multi-angle monitor displaying Camera A, Camera B, and Camera C running simultaneously.
   - The active camera angle is outlined with a bold colored border.

---

## 3. Perform Live Switching During Playback

Just like a live broadcast director, you can switch angles as the dialogue unfolds:

1. Click **Play** (or press **Space**).
2. As you listen to the conversation:
   - Press **1** on your keyboard (or click Angle 1) when the wide shot is needed.
   - Press **2** when the host speaks.
   - Press **3** when the guest responds.
3. Every time you press a number key, Drift drops a cut-point and reassigns the active stream to that camera angle.
4. If you miss a cut or switch a second too late, simply pause, scrub back with the playhead, and press the correct number key to overwrite the cut.

---

## 4. Commit the Multicam Cut to the Timeline

Once you finish switching the scene:

1. Look at the action buttons at the bottom of the Multicam window:
   - **Save combined**: Flattens the entire multi-camera performance into a single, clean sequence on `Track 1`, automatically trimming and stitching the selected camera sections.
   - **Save as separate tracks**: Keeps all tracks intact, blading the non-active segments so you can manually fine-tune cuts and roll edits later.
2. Click **Save combined**.
3. Your timeline updates instantly with the finished multi-angle sequence.

---

## 5. Master the Final Export

To produce the highest possible visual and auditory quality for your masters:

1. In the editor header, click **Export** (**Ctrl+E**).
2. Choose your export format mode:
   - **Video**: Master audio-video delivery.
   - **Audio**: Export standalone podcast MP3, WAV, or AAC.
   - **GIF**: Export lightweight looping animated graphics.

### Selecting the Optimal Codec
Under **Advanced ➔ Video Encoder**, select based on your destination:

| Codec | Best Destination | Pros / Cons |
|---|---|---|
| **H.264 / AVC** | Web, YouTube, Mobile, Legacy devices | Universal playback compatibility across every screen. |
| **H.265 / HEVC** | 4K HDR, Archival, Modern Streaming | 50% smaller file size than H.264 at identical visual quality. |
| **AV1** | Next-gen web video (YouTube / Chrome) | Highest compression efficiency; open and royalty-free. |
| **Apple ProRes (422 / 4444)** | Film festivals, Client delivery, Broadcast masters | Visually lossless intra-frame compression; large file size. |

### Hardware Acceleration
Look for the green label: **Hardware-accelerated export**. Drift leverages your system's dedicated GPU encoder:
- **NVENC**: NVIDIA GeForce & RTX graphics cards.
- **QuickSync**: Intel Core CPUs with integrated or Arc graphics.
- **VA-API**: Linux AMD and Intel hardware acceleration.
- **VideoToolbox**: Apple Silicon (M1/M2/M3/M4) hardware encoding.

### Quality Encoding (CRF vs Bitrate)
- Choose **Constant Quality (RF)**:
  - **RF 16 – 18**: Visually lossless for premium 4K master uploads.
  - **RF 21 – 23**: Balanced standard web quality with compact file sizes.

### Exporting Transparent Alpha Channels
If you built an animated title, lower third, or sticker overlay and want to export it with a transparent background:
1. In the project canvas settings, set the canvas background to **Transparent (Checkerboard)**.
2. In the Export dialog, choose **ProRes 4444** or **WebM (VP9 with Alpha)**.
3. Check **Preserve alpha channel**.
4. Click **Export**. The rendered video file can now be dropped over footage in any video editor with complete background transparency!
