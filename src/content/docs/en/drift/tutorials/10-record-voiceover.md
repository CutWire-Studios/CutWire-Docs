---
sidebar_position: 10
title: "10. Record a Voiceover with the Teleprompter"
description: Record narration in the Record workspace while a script scrolls, then keep or discard the take.
---

# Record a Voiceover with the Teleprompter

This walk uses the **Record** workspace: a script in the teleprompter, a take from the recorder, and the clip landing on the timeline. Mixing and loudness are in [Audio cleanup](./05-audio-cleanup-mixing).

![Recorder panel, ready to take a voiceover](../assets/recorder.avif)

## 1. Open Record

1. In the header, choose **Record** under **Everyday**, or press `Alt+5`.
2. The layout is **Media · Library** and **Preview** on the left and center, **Teleprompter** above **Recorder** on the right, and **Timeline** beside **Audio Mixer** along the bottom. See [Record](../workspaces/record).

## 2. Write the script

1. In **Teleprompter**, stay in edit (the control tooltip is **Edit script** when you are already reading).
2. Type a few short lines.
3. Set **Speed** (lines per second) and **Size** (12 to 96 px).
4. Turn on **Follow recording** so scrolling starts, pauses, and stops with the take.
5. **Show over preview** draws the script on the preview if you want it there too.

**Read mode** and **Start scrolling** let you rehearse before you record. **Back to top** resets the scroll.

## 3. Record

1. In **Recorder**, click the microphone name and pick the input. The status reads **READY**. There is a level meter and a gain control.
2. Put the playhead where the line should start.
3. Click **Start recording**. Playback starts if it was stopped. The status reads **REC**. With **Follow recording** on, the script scrolls. There is no countdown.
4. Click **Stop - finish recording and save to track** when you are done. **Pause recording** and **Cancel - discard recording** are there while the take is running.

The clip is named **Voiceover** plus a number. It starts at the playhead on the selected audio track, or on an audio track Drift creates. A take shorter than a fifth of a second is discarded.

## 4. Optional noise removal

Select the new clip. On the right, open the **Noise Removal** tab next to **Recorder**. You can preview **Original** and **Noise removed**, then click **Remove noise**. That runs the whole clip and adds the clean audio as a new track above it. The original clip stays.