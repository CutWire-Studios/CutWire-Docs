---
sidebar_position: 3
title: "3. Creating a Viral Short or Reel with Auto-Captions"
description: "Produce a high-retention 9:16 TikTok, Reel, or YouTube Short on a 9:16 canvas, AI Whisper auto-captions, kinetic typography, and punch-in zooms."
---

# Creating a Viral Short or Reel with Auto-Captions

Short-form platforms (TikTok, Instagram Reels, YouTube Shorts) demand tight pacing, clear vertical framing, and bold on-screen subtitles. In this tutorial, you will assemble a fast-paced vertical video, punch in on key phrases, generate synchronized AI captions, and apply stylized text animations.

---

## 1. Set the 9:16 Vertical Canvas

1. Start a new project (**Ctrl+N** / `Cmd+N`).
2. In the layout chooser:
   - Select **TikTok** ➔ **TikTok (9:16)** or **Instagram** ➔ **IG Reel (9:16)**.
   - Choose **1080p** (1080 × 1920 pixels).
   - Click **Continue**.
3. The canvas size is what makes the picture 9:16. **Edit (Portrait)** (`Alt+2`) only rearranges panels: preview on the right, and assets, properties, and the timeline stacked on the left. You can switch to it from **Everyday**, or leave **Edit** active. With **Workspace orientation** on **Auto**, a canvas taller than it is wide already shows that arrangement while the header chip still says **Edit**. See [Edit (Portrait)](../workspaces/edit-portrait).

---

## 2. Eliminate Dead Air with Ripple Cuts

Short-form videos require zero pauses between sentences:

1. Drag your vertical talking-head video onto `Track 1`.
2. Press **Space** to play. Keep your fingers over **Q**, **W**, and **S**:
   - As soon as the speaker finishes a sentence, pause and press **S** to cut.
   - Scrub forward past the silence or breath until the very first syllable of the next word.
   - Press **Q** (Ripple Trim Left).
3. The silence is removed and the subsequent sentence snaps forward seamlessly. Repeat this across the clip to create a rapid, energetic spoken narrative.

---

## 3. Create Dynamic Punch-In Zooms

To hold viewer attention and emphasize key points, alternate between wide and zoomed-in shots:

1. Every 4 to 6 seconds, locate a word or phrase with high emphasis.
2. Press **S** at the start and end of that phrase to isolate it as its own clip slice.
3. Click the isolated clip slice to select it.
4. In the **Properties panel** on the right, switch to the **Transform** tab (maximize icon).
5. Increase the **Scale** slider from `100%` up to `125%` or `135%`.
6. (Optional) Adjust **Position Y** slightly to ensure the speaker's eyes remain centered in the top third of the frame.

When the playhead reaches this clip, the camera instantly "punches in," breaking visual monotony.

---

## 4. Generate AI Subtitles with Whisper

![The Subtitles panel listing caption cues](../assets/tutorial-03-subtitles.avif)

Drift includes built-in neural speech recognition that runs locally on your machine with zero cloud delays:

1. Look at the **Assets panel** on the left and switch to the **Subtitles** tab (speech bubble icon).
2. If this is your first time using captions:
   - Drift displays a button: **Install Whisper Speech Model**.
   - Click it to download the lightweight ONNX speech model from the Addons catalog.
3. Once ready, set your options:
   - **Language**: Select your language (or keep **Auto-detect**).
   - **Words per cue**: For vertical shorts, select **1 word** or **2 words** (rapid, TikTok-style word bursts) instead of full paragraphs.
4. Click **Add auto caption**.
5. Drift analyzes the dialogue and populates the **Subtitle lane** directly above your video track with perfectly timed caption blocks.

---

## 5. Style Captions with Kinetic Typography

Now make your subtitles pop against any background:

1. Click any caption block on the timeline.
2. The **Text Inspector** opens in the Properties panel. Switch to the **Style** sub-tab:
   - **Font**: Pick a bold, modern typeface (such as *Hanken Grotesk*, *Montserrat*, or *Impact*).
   - **Size**: Set to `72 px` – `84 px` so it is easily readable on mobile screens.
   - **Case**: Choose **All Caps (UPPERCASE)** for maximum punch.
3. Add layered shading for contrast:
   - Under **Shading Layers**, click `+` and choose **Stroke**.
   - Set stroke color to `#000000` (pure black), width to `10 px`, and alignment to **Outside**.
   - Click `+` again and add a **Glow** or **Drop Shadow** with `15 px` blur.
4. Add kinetic motion:
   - Switch to the **Animate** sub-tab.
   - Under **In Animation**, select **Pop**, **Bounce**, or **Wave**.
   - Set **Stagger** to **Word**. As words are spoken, they dynamically bounce into view.

> [!TIP]
> Changes made to one caption cue automatically format all cues on the subtitle track when **Apply to all captions** is checked!

---

## 6. Add Stickers & Sound FX Overlays

1. In the **Assets panel**, switch to the **Stickers** tab (smiley icon).
2. Search for relevant reaction stickers (e.g. fire, warning, arrow, checkmark).
3. Drag a sticker onto `Track 3` directly above your video at the moment you want it to appear.
4. In the preview viewport, use the on-screen transform handles to position and scale the sticker.
5. In the **Assets panel**, switch to the **Sounds** tab.
6. Drag a quick *"Whoosh"* or *"Pop"* sound effect onto an audio track directly beneath the sticker to make the graphic visually and audibly impactful.

---

## 7. Export for TikTok, Instagram & Shorts

1. Click **Export** in the top header (or press **Ctrl+E**).
2. Verify settings:
   - **Aspect**: `9:16 (1080 × 1920)`.
   - **Frame Rate**: `30 fps` (or match source).
   - **Quality**: Constant Quality `RF 18` (high visual fidelity with compact file size).
3. Click **Export**.
4. Transfer the exported `.mp4` directly to your phone or upload via your browser. You now have a polished, platform-native short video!
