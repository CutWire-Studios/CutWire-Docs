---
sidebar_position: 6
title: Audio production, mixing & DSP
description: "Master audio post-production in Drift: volume rubberbanding, AI neural denoise, multi-track Audio Mixer, broadcast BS.1770 loudness, voiceover recording, and DSP effects."
---

# Audio production, mixing & DSP

Audio clarity makes or breaks video retention. Drift provides a comprehensive audio workstation inside the video editor: neural AI denoise, voiceover recording, dynamic equalizers, compressors, custom fade curves, a multi-track mixing console, and broadcast-standard BS.1770 loudness metering.

![Audio effects / Sounds panel](../assets/audio-properties.avif)

---

## Volume, Pan & Timeline Rubberbanding

Select any audio or video clip and open **Properties ➔ Audio**:

| Control | Range | Purpose |
|---|---|---|
| **Volume** | `0.00` to `2.00` (`+6 dB`) | Master clip gain. Double-click slider to reset to `1.00` (`0 dB`). |
| **Pan** | `-1.0` (Left) to `+1.0` (Right) | Stereo placement in the mix. |
| **Pitch Shift** | `-12` to `+12` semitones | Shifts pitch without altering playback speed. |
| **Mute** | On / Off | Silences clip audio without removing it from the timeline. |

### Timeline Volume Rubberband
Every audio clip on the timeline displays a thin volume line:
- Drag the line vertically to change volume quickly.
- `Ctrl+Click` (or double-click) the line to add **volume keyframe dots**.
- Drag keyframe dots to create custom volume ramps (e.g. ducking music down during speech, or swelling up during transitions).

### Custom Fade Shapes
In the **Fade Curve** window, customize audio fade-ins and fade-outs:
- **Linear**: Constant volume drop.
- **S-Curve (Smooth)**: Natural perceptual transition that avoids sudden volume drops.
- **Exponential**: Fast initial dip followed by a gentle tail.

---

## AI Neural Denoise (DeepFilterNet)

Eliminate background fan noise, air conditioner hum, traffic, and room reflections without cutting off quiet vocal tails:

1. Select your dialogue clip and scroll to **Remove Noise** in the Audio Inspector.
2. If not already installed, Drift prompts you to download the DeepFilterNet ONNX neural model.
3. Click **Remove noise**.
4. Drift isolates human vocal formants and suppresses ambient noise across the entire clip. The clean result replaces the noisy audio non-destructively, preserving your source file.

---

## Built-In Voiceover Recording Booth

Record live studio narration directly into your project:

1. Switch to the **Record Workspace** (**Alt+9**) or open the **Recorder Panel**.
2. **Device**: Choose your microphone or audio interface from the dropdown list.
3. **Target Track**: Select which audio track will receive the recording (e.g. `Audio 2`).
4. Monitor the live input meter: ensure your normal speaking volume averages `-12 dB` and peaks at `-6 dB` (green/yellow zone).
5. Click **Record** (or press `R`).
6. A visual 3-2-1 countdown appears in the preview. Speak your narration in sync with the video.
7. Press **Space** to stop. The audio clip appears on your chosen track immediately.

---

## Multi-Track Audio Mixer Panel

Switch to the **Audio Workspace** (**Alt+8**) to open the mixing console:

- **Per-Track Faders**: Individual vertical motorized-style faders for every video and audio track on your timeline.
- **Mute (`M`) & Solo (`S`)**: Isolate a single track to diagnose clicks or balance dialogue against music.
- **Pan Knobs**: Place instruments or sound effects in the stereo field.
- **Master Bus**: Master output fader controlling overall project gain.

### BS.1770 K-Weighted Broadcast Loudness Meter
Streaming platforms (YouTube, Spotify, Apple Podcasts, Netflix) enforce strict loudness standards. Drift's Master Bus features a real-time ITU-R BS.1770 K-weighted loudness meter:

| Metric | Target Standard | Purpose |
|---|---|---|
| **Integrated LUFS** | **-14 LUFS** (YouTube/Web) / **-23 LUFS** (EBU R128) | Average perceived loudness across the entire project duration. |
| **Short-Term LUFS** | -18 to -12 LUFS | Dynamic loudness measured over a rolling 3-second window. |
| **True Peak (dBTP)** | Maximum **-1.0 dBTP** | Inter-sample peaks; guarantees audio will not distort when platforms transcode to lossy MP3/AAC. |

---

## Audio DSP Effects Suite

Under **Properties ➔ Audio FX** (`adj:audioEffects`), chain studio audio processors:

### Utility & Dynamics
- **Utility EQ**: 10-band Graphic and Parametric Equalizer. High-pass filter (cut below 80 Hz) and high-shelf boost (air at 10 kHz).
- **Utility Compressor**: Smooths out volume spikes (`Threshold`, `Ratio`, `Attack`, `Release`, `Makeup Gain`).
- **Utility De-Esser**: Tames piercing "S" and "T" vocal sibilance.
- **Utility Noise Gate**: Silences room noise during pauses between speech.
- **Utility Limiter**: Hard ceiling on master bus to prevent digital clipping.
- **Utility Leveler**: Automatic speech leveling for uneven microphone distance.

### Space & Modulation
- **Echo & Slapback**: Synchronized rhythmic delays.
- **Chorus & Flanger**: Rich ensemble stereo doubling.
- **Stereo Widen**: Expands narrow mono or stereo mixes into an immersive wide field.
- **Reverb**: Concert hall, studio room, and ambient acoustic reflections.

### Texture & Lo-Fi
- **Tape Saturation**: Analog magnetic tape warmth and subtle harmonic distortion.
- **Vinyl**: Gramophone crackle and subtle needle rumble.
- **8-Bit & Bitcrush**: Retro arcade sample rate reduction.

### Transmission & Creative Voice Changers
- **Transmission**: Telephone, Walkie-Talkie, Megaphone, Underwater, Muffled.
- **Voice Changers**: Robot, Alien, Deep Voice, Chipmunk, Vader, Wobble.
