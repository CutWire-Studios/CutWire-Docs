---
sidebar_position: 5
title: "5. Audio Cleanup, Voiceover & Broadcast Mixing"
description: "Master professional audio post-production in Drift: remove hiss with neural AI denoise, record voiceovers, apply EQ and compression, and balance broadcast LUFS levels."
---

# Audio Cleanup, Voiceover & Broadcast Mixing

Great video cannot save bad audio. In this tutorial, you will clean up a noisy voice recording, record an in-editor voiceover pickup, sculpt tone using EQ and dynamic compression, perform automated volume ducking, and master your mix to industry loudness standards.

---

## 1. Eliminate Background Noise with AI Neural Denoise

If your recording suffers from computer fans, HVAC hum, traffic, or electrical hiss:

1. Click the dialogue clip on your timeline to select it.
2. In the **Properties panel** on the right, switch to the **Audio** tab (speaker icon).
3. Scroll down to the **Remove Noise (AI Denoise)** section.
4. If not already installed, click **Download Denoise Model** to fetch the lightweight DeepFilterNet neural network from the Addons catalog.
5. Click **Remove noise**.
6. Drift runs neural speech isolation across the audio stream, surgically extracting human voice frequencies while discarding steady-state and non-stationary background noise.

> [!NOTE]
> Unlike old-school noise gates that cut off abruptly between sentences, Drift's neural denoiser suppresses background noise even *while* the speaker is talking.

---

## 2. Record a Studio Voiceover Pickup

If you need to add narration or replace a botched line:

1. Switch to **Record** (`Alt+5`). See [Record](../workspaces/record).
2. In **Recorder**, click the microphone name to choose the input. Watch the level meter. The status reads **READY**.
3. Place the playhead where the line should start. **Start recording** uses the selected audio track, or creates one. There is no target-track menu on the recorder.
4. Click **Start recording**. Playback starts if it was stopped. There is no countdown, and the default keymap does not use `R` for this.
5. Click **Stop - finish recording and save to track**. **Pause recording** and **Cancel - discard recording** are available while you are recording.
6. The clip is named **Voiceover** plus a number and starts at the playhead.

---

## 3. Shape Tone with EQ and Dynamics

To give your voice that rich, punchy "radio/podcast" clarity:

1. Select your dialogue clip and go to the **Properties panel** ➔ **Audio FX** tab (`adj:audioEffects`).
2. Click **Add Effect** and choose **Utility EQ** (Parametric Equalizer):
   - **High-Pass Filter (Low Cut)**: Set to `80 Hz` to eliminate boomy desk thumps and wind rumble.
   - **Mid Cut**: Drop `300 Hz` – `400 Hz` by `-2 dB` to remove "muddy" boxy room resonances.
   - **High Boost**: Boost `3.5 kHz` – `5 kHz` by `+2.5 dB` for crisp vocal presence and air.
3. Click **Add Effect** again and choose **Utility Compressor**:
   - **Threshold**: Set to `-18 dB`.
   - **Ratio**: Set to `3:1` or `4:1`.
   - **Attack**: `15 ms`.
   - **Release**: `100 ms`.
   - **Makeup Gain**: `+3 dB`.
   
   The compressor tames sudden loud shouts while lifting quiet whispers, creating a steady, consistent vocal delivery.
4. If the speaker has harsh "s" or "t" sounds, add the **Utility De-Esser** and set the frequency around `6.5 kHz` to soften harsh sibilance.

---

## 4. Automate Music Ducking with Fade Curves

![The Fade shape editor](../assets/tutorial-05-fade-curve.avif)

When background music plays beneath dialogue, it should automatically lower its volume so words are easily understood:

1. Drag your music track onto `Track 3` beneath your voice tracks.
2. Click the music clip to select it.
3. In the timeline, you will see a thin horizontal line across the clip: the **Volume Rubberband**.
4. Double-click the line (or hold `Ctrl` and click) to drop keyframe dots:
   - Dot 1: Just before the voice begins (`Volume: 0.80`).
   - Dot 2: Right as the voice speaks (`Volume: 0.15`).
   - Dot 3: Where the voice stops speaking (`Volume: 0.15`).
   - Dot 4: Half a second later (`Volume: 0.80`).
5. Drag Dot 2 down to `15%`. When speech starts, the music smoothly ducks out of the way, and swells back up during pauses.
6. Open the **Fade Curves** inspector to choose an **S-Curve** shape for the smoothest perceptual volume transitions.

---

## 5. Master Broadcast Loudness with the Audio Mixer

![The Audio Mixer with master loudness controls](../assets/tutorial-05-audio-mixer.avif)

Before publishing, ensure your video isn't too quiet or distorting:

1. Switch to **Audio** (`Alt+4`). See [Audio](../workspaces/audio).
2. The **Audio Mixer Panel** displays individual vertical channel faders for each track alongside the **Master Bus**.
3. Press **Space** to play your entire edit from start to finish.
4. Select a clip and click **Analyze** on the mixer. It reports loudness in LUFS and true peak in dBTP. **Normalize to** offers **-14 LUFS**, **-16 LUFS**, and **-23 LUFS**.

Your video now boasts clear, pristine dialogue, balanced background music, and standard streaming loudness!
