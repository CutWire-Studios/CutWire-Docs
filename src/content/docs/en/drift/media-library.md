---
sidebar_position: 6
title: Media library & assets
description: "How to import and organize media files, manage project bins, run scene detection, and browse assets in Drift."
---

# Media library & assets

The left **Assets panel** is your creative vault: import raw video, audio, graphics, 3D models, and documents, or browse built-in transitions, effects, and speech generators.

![Assets panel Media tab](./assets/assets-media.avif)

---

## Supported File Formats

Drift accepts a wide range of production formats across desktop and mobile:

| Media Type | Supported Extensions | Notes |
|---|---|---|
| **Video** | `.mp4`, `.mov`, `.mkv`, `.webm`, `.avi`, `.m4v`, `.prores` | H.264, H.265/HEVC, AV1, VP9, ProRes 422/4444. |
| **Audio** | `.mp3`, `.wav`, `.aac`, `.flac`, `.ogg`, `.m4a`, `.opus` | Lossless and compressed audio, multi-channel support. |
| **Images** | `.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`, `.svg` | High-resolution raster images and scalable SVG vectors. |
| **Image Sequences** | Folder with numbered frames (e.g., `frame_0001.png`) | Automatically detected and imported as a single video clip. |
| **3D Models** | `.gltf`, `.glb`, `.obj` | Fully composited inside Drift's 3D viewport with lighting. |
| **Motion Graphics** | `.json`, `.lottie` | Lottie vector animation assets rendered via Skia/Skottie. |
| **Vector Documents** | `.pdf` | Multi-page PDF vector layouts with keyframable scroll and zoom. |
| **Subtitles** | `.srt`, `.vtt` | Timed caption tracks imported directly to the subtitle lane. |

---

## Organizing Assets with Bins & Folders

When working on complex projects, organize your footage with hierarchical folders:

1. In the **Media** tab, right-click any empty space and choose **New folder**.
2. Name your folder (e.g. `A-Roll_Interviews`, `B-Roll_Drone`, `Sound_Effects`, `Music`).
3. Drag media items directly into folders.
4. Use the **Bin Breadcrumbs** at the top of the panel to navigate back up the folder tree.
5. Click the **Star icon** on any asset card to tag it as a **Favorite** for instant retrieval.
6. Use the **Search Bar** (`Ctrl+F` or click search) to filter clips instantly by name or file type.

---

## Automated Scene Detection

Long continuous video files can be automatically subdivided into individual scenes:

1. Open the **Scenes** tab in the Assets panel.
2. Select your imported video file and click **Detect Scenes**.
3. Drift analyzes visual transitions across every frame.
4. Once analysis completes, every detected shot appears as an independent scene thumbnail that you can preview and drag directly onto the timeline.

---

## Assets Panel Tab Directory

The vertical rail on the left lets you quickly toggle between different asset engines:

### 1. Media
Project files, user bins, resolution tags, and ingestion options. Double-clicking any video opens it in the [Source Lab](./clip-tools/source-lab) for subclip trimming and normalization.

### 2. Text
Pre-designed typography styles, lower-thirds, social callouts, and credit rolls. Restyle and animate in the [Text Inspector](./clip-tools/text-and-titles).

### 3. Subtitles
Speech-to-text auto-caption generation via local Whisper AI, subtitle lane management, and `.srt`/`.vtt` file interchange. See [Captions](./clip-tools/captions).

### 4. Speech (Text-to-Speech & Voice Cloning)
Built-in neural speech synthesis:
- Type your script into the composer.
- Choose from local or cloud voice personas.
- **Voice Cloning**: Click **New Voice** ➔ **From selected clip** to clone a speaker's voice directly from timeline dialogue!
- Adjust **Expressiveness** and speaking speed, then click **Generate speech** to drop synthetic speech clips directly onto your timeline.

### 5. Stickers
Emoji picker and downloadable sticker graphics grouped by category (Reactions, Arrows, Badges, Social Icons).

### 6. Shapes
Scalable vector shapes (Rectangles, Ellipses, Stars, Callout bubbles, Banners) supporting Drift's advanced multi-layer shading stack. See [Stickers and shapes](./clip-tools/stickers-and-shapes).

### 7. Masks
Geometric masks and neural subject segmenters (RVM for people, SAM 2 for arbitrary objects).

### 8. Effects
50+ GPU-accelerated video effects, AI depth maps, lens flares, film grain, and face filters. See [Effects](./clip-tools/effects).

### 9. Templates
Pre-packaged multi-track motion designs with beat-synced animations and typography. See [Templates](./clip-tools/templates).

### 10. Transitions
Wipes, radial zooms, dissolves, voronoi shatter, and glitch cut transitions. See [Transitions](./clip-tools/transitions).

### 11. Audio FX
Audio DSP modules: 10-band Graphic EQ, Compressor, Noise Gate, Limiter, Reverb, Chorus, Flanger, and Voice Changers. See [Audio](./clip-tools/audio).
