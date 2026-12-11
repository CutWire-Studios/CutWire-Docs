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
| **Volume** | `0` to `2` | Clip gain. The row can be keyframed. |
| **Pan** | `-1` to `+1` | Readout is **L**, **C**, or **R**. Negative is left. |

### Fades
**Fade in** and **Fade out** are on the **Animation** tab. The curve window is titled **Fade in curve** or **Fade out curve**. Its shapes include **Linear**, **Smooth**, **Natural**, and **Ease Out**.

---

## AI Neural Denoise (DeepFilterNet)

Eliminate background fan noise, air conditioner hum, traffic, and room reflections without cutting off quiet vocal tails:

1. Select your dialogue clip and scroll to **Remove Noise** in the Audio Inspector.
2. If not already installed, Drift prompts you to download the DeepFilterNet ONNX neural model.
3. Click **Remove noise**.
4. Confirm to process the whole clip. Drift adds a new audio clip on a track above, named with **(denoised)**. The original clip stays.

---

## Built-In Voiceover Recording Booth

Record live studio narration directly into your project:

1. Switch to **Record** (`Alt+5`). The panels are described on [Record](../workspaces/record).
2. In **Recorder**, click the microphone name to choose the input. There is a level meter and a gain control. The status reads **READY**.
3. **Start recording** uses the selected audio track. If the selection is not an audio track, Drift uses or creates one. There is no separate target-track menu on the recorder, and the default keymap does not bind this to `R`.
4. Click **Start recording**. If playback is stopped, it starts. The status reads **REC**. There is no countdown.
5. Click **Stop - finish recording and save to track**. While recording you can also **Pause recording** or **Cancel - discard recording**.
6. The new clip is named **Voiceover** plus a number, starting at the playhead. A take shorter than a fifth of a second is discarded.

---

## Multi-Track Audio Mixer Panel

Switch to **Audio** (`Alt+4`) to open the mixer beside the preview. The layout is on [Audio](../workspaces/audio).

- **Per-Track Faders**: Individual vertical motorized-style faders for every video and audio track on your timeline.
- **Mute** and **Solo** (`S`): Mute a track, or solo it, from the track header or the mixer.
- **Pan Knobs**: Place instruments or sound effects in the stereo field.
- **Master Bus**: Master output fader controlling overall project gain.

### Loudness
The Audio mixer can measure loudness. The readout is **Loudness: … LUFS, true peak … dBTP**. The measurement follows BS.1770. In Source Lab, normalize targets include **-14 LUFS (streaming)**, **-16 LUFS**, and **-23 LUFS (broadcast)**.

---

## Audio DSP Effects Suite

Under **Properties → Audio FX**, chain audio processors:

### Utility & Dynamics
- **EQ**: **Low**, **Mid**, and **High**.
- **Compressor**: **Threshold (dB)**, **Ratio**, **Attack (ms)**, **Release (ms)**, **Makeup Gain**.
- **De-esser**: **Intensity**, **Max Reduction**, **Frequency**.
- **Noise Gate**: **Threshold**, **Strength**, **Attack (ms)**, **Release (ms)**.
- **Limiter**: **Drive** and **Ceiling**.
- **Voice Leveler**: **Strength** and **Target Peak**.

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
- **Voice changers**: **Robot**, **Alien**, **Deep Voice**, **Chipmunk**, **Dark Lord**, **Wobble**.
