---
sidebar_position: 6
title: Record
description: Record a voiceover against the preview, with a teleprompter, the recorder, and noise removal.
---

# Record

Use Record to capture narration while the timeline plays. Shortcut: `Alt+5`. It is an Everyday workspace.

The default keymap does not put this on a single key. Use the record button in the **Recorder** panel.

![Recorder panel, ready to take a voiceover](../assets/recorder.avif)

## Layout

The top is about 60 percent of the window. The bottom is the rest.

| Region | Panels |
|---|---|
| Top left | **Media · Library** |
| Top center | **Preview** |
| Top right, upper | **Teleprompter** |
| Top right, lower | **Recorder** and **Noise Removal**, as tabs. **Recorder** is in front. |
| Bottom, wider left | **Timeline** |
| Bottom right | **Audio Mixer** |

## Panels

| Panel | Job |
|---|---|
| **Media · Library** | The media library, so you can still see the clips you are talking over. |
| **Preview** | The picture at the playhead. Starting a recording starts playback if it is stopped. |
| **Teleprompter** | Your script. **Edit script** and **Read mode** switch the view. **Start scrolling** and **Pause scrolling** roll the text. **Back to top** resets it. **Speed** is in lines per second (0.1 to 5). **Size** is 12 to 96 px. **Follow recording** starts, pauses, and stops scrolling with the recording. **Show over preview** draws the script on the preview. |
| **Recorder** | Status reads **READY**, **REC**, or **PAUSED**, with a timer and a level meter. Click the microphone name to switch input. The round button is **Start recording**. While recording it is **Stop - finish recording and save to track**. **Pause recording** / **Resume recording** and **Cancel - discard recording** appear only while you are recording. |
| **Noise Removal** | Previews a short section of the selected audio or video clip as **Original** and **Noise removed**. **Remove noise** runs the whole clip and adds the clean result as a new audio track above it. The original clip is left in place. |
| **Timeline** | Where the voiceover lands. |
| **Audio Mixer** | Track strips, including the one you are recording onto. |

## Where the take goes

**Start recording** uses the selected audio track. If the selection is not an audio track, Drift uses or creates an audio track. The clip is named **Voiceover** plus a number, and it starts at the playhead. A take shorter than a fifth of a second is discarded.

Stopping pauses playback and leaves the playhead at the end of the new clip.