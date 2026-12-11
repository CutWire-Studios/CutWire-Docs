---
sidebar_position: 9
title: AI captions, subtitles & transcription
description: "Generate and edit synchronized subtitles in Drift: local Whisper AI speech-to-text, 1-word viral shorts packing, cue splitting, and SRT/VTT interchange."
---

# AI captions, subtitles & transcription

Captions are essential for mobile viewers who watch without sound. Drift features a local Whisper AI speech-to-text engine that transcribes dialogue offline on your device, formats cues automatically, and provides full subtitle lane editing.

![Subtitle editor](../assets/captions.avif)

---

## 1. Generating Auto-Captions with Whisper AI

1. Place your talking video or dialogue clip on the timeline.
2. Open the **Subtitles** tab in the Assets panel (speech bubble icon), or open the **Subtitles Workspace** (**Alt+6**).
3. If Whisper is not installed yet, click **Download Whisper Speech Model** to fetch the ONNX speech recognition package from the Addons catalog.
4. Set transcription parameters:
   - **Language**: Choose your language (English, Spanish, French, German, Japanese, Chinese, etc.) or select **Auto-detect**.
   - **Words Per Cue (Pacing)**:
     - **1 Word**: Single-word burst style popular on TikTok, Reels, and YouTube Shorts.
     - **2 Words**: Punchy two-word phrasing.
     - **Recommended (Natural)**: Standard sentence-based phrasing grouped by speech pauses.
5. Click **Add auto caption**.
6. Drift transcribes the speech stream and automatically populates the **Subtitle Lane** directly above your video track with synchronized cue cards.

---

## 2. Dedicated Subtitle Workspace (`Alt+6`)

For long-form dialogue, switch to the **Subtitles** workspace (`Alt+6`). The panel arrangement is on [Subtitles](../workspaces/subtitles).
- **Subtitle Lane Panel**: Overview of all cues across the timeline with word-level boundaries.
- **Subtitle Text Panel**: Fast text transcription editor; tab through cues to fix typos without touching the mouse.
- **Subtitle Timing Panel**: Exact start and end millisecond timestamps.

### Cue Editing Actions
- **Split Cue**: Scrub to a pause inside a cue card and click **Split** to subdivide long sentences.
- **Merge Cue**: Click **Merge with Next** to combine two adjacent cues into one.
- **Drag Timing**: Drag cue handles directly along the timeline's subtitle lane to adjust start and end frames visually against the audio waveform.

---

## 3. Global Styling Across All Captions

You do not need to restyle individual subtitle cues one by one:

1. Click any cue on the subtitle lane.
2. In the **Properties panel**, switch to the **Text Style** inspector:
   - **Font & Size**: Choose high-impact fonts (*Montserrat*, *Hanken Grotesk*, *Impact*) at 72–84 px.
   - **Case Transform**: Convert to **UPPERCASE** with one click.
   - **Shading Stack**: Add an **Outside Stroke** (`10 px` black) and **Drop Shadow** so text stands out over any background footage.
   - **Kinetic Animations**: Choose an entrance preset like **Bounce**, **Pop**, or **Wave** with per-word stagger.
3. Check **Apply style to all captions** at the bottom of the panel. Drift instantly formats every subtitle cue in the project to match!

---

## 4. Subtitle Interchange (.SRT & .VTT)

### Importing External Subtitles
1. In the **Subtitles** tab, click **Import subtitle file**.
2. Select any `.srt` or `.vtt` file from disk.
3. Drift parses timestamps and lays the cues out onto a new subtitle track on the timeline.

### Exporting Subtitles
1. Select your subtitle track on the timeline.
2. In the Subtitles inspector, click **Export Cues**.
3. Choose `.srt` or `.vtt`. The saved file can be uploaded directly to YouTube, Vimeo, or broadcast closed-captioning workflows.
