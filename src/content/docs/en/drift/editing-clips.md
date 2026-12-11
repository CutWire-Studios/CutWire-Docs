---
sidebar_position: 8
title: Editing clips & inspectors
description: "How to edit clip properties in Drift: timing, transforms, audio, masks, animations, and copy/paste attributes."
---

# Editing clips & inspectors

Selecting any clip on the timeline populates the **Properties panel** on the right side of the screen. Drift uses a context-aware inspector: only the tabs relevant to the selected clip kind (video, audio, text, shape, 3D model, vector, or subtitle) appear.

![Properties panel for a selected clip](./assets/properties-general.avif)

---

## Core Editing Shortcuts

Before inspecting properties, shape your clips quickly using timeline keyboard commands:

| Action | Shortcut | What it does |
|---|---|---|
| **Select Tool** | `V` | Standard pointer for selecting and moving clips. |
| **Split / Blade** | `S` (or `B`) | Slices the clip at the exact playhead position. |
| **Ripple Trim Left** | `Q` | Deletes the start of the clip up to the playhead and ripples all following clips left to close the gap. |
| **Ripple Trim Right** | `W` | Deletes from the playhead to the end of the clip and closes the gap. |
| **Merge Clips** | `Ctrl+M` | Combines adjacent split segments back into a single continuous clip. |
| **Nudge Frame** | `Alt+Left` / `Alt+Right` | Shifts the selected clip backward or forward by exactly 1 frame. |
| **Next / Previous Cut** | `Alt+Down` / `Alt+Up` | Jumps the playhead directly to the next or previous edit cut point. |
| **Link / Unlink Audio** | `Ctrl+Shift+L` / `Ctrl+Shift+U` | Groups or ungroups video and audio streams so they move together or independently. |
| **Separate Audio** | `Ctrl+Shift+S` | Pulls the audio track out of a video clip onto its own standalone audio track. |
| **Duplicate** | `Ctrl+D` | Duplicates selected clips. |
| **Copy / Paste Attributes** | `Ctrl+Alt+C` / `Ctrl+Shift+V` | Copies specific transforms, effects, or volume settings and pastes them onto other clips. |

---

## Property Inspector Tabs Directory

| Tab | Icon | Applies To | Key Capabilities |
|---|---|---|---|
| **General** | Info | All clips | Clip label, start time, duration, source file path, in/out trim bounds. |
| **Transform** | Maximize | Visual clips | 2D/3D Position, Scale, Rotation, Opacity, Pivot point, Flip Horizontal/Vertical, 3D Gizmo. |
| **Text** | Type | Text & Titles | Typography, multi-layer shading stack (fills, strokes, shadows, glows, extrusions), gradient sweeps, animation presets. |
| **Shape** | Shapes | Shapes | Vector path geometry, fill/stroke styling, corner roundness, animated dash offsets. |
| **Motion** | Layers | Lottie / Vector | Vector playback progress, looping, frame rate, vector recoloring. |
| **3D Model** | Box | `.gltf` / `.obj` | 3D lighting, rotation, camera projection, scale, material textures. |
| **PDF** | FileText | Vector PDFs | Page selection, multi-page layout (column, row, grid), keyframable scroll and zoom. |
| **Subtitles** | Captions | Subtitle cues | Cue text, start/end timestamps, cue split/merge, global font styling. |
| **Camera** | Video | 3D Scenes | 3D camera pan, tilt, roll, and focal depth. |
| **Stabilization** | LocateFixed | Video clips | Handheld camera shake removal and gyro smoothing. |
| **Animation** | Sparkles | Visual clips | Preset In/Out/Loop entrance and exit animations (Pop, Bounce, Fade, Slide). |
| **Audio** | Volume | Audible clips | Volume slider, Left/Right pan, pitch shift, fade shapes, and AI neural denoise. |
| **Speed** | Gauge | Retimable clips | Constant speed multipliers, speed curve velocity presets, custom Bezier graphs, freeze frames. |
| **Blending** | Blend | Visual clips | Blend modes: Normal, Multiply, Screen, Overlay, Add, Darken, Lighten, Color Dodge. |
| **Masks** | Mask | Visual clips | Geometric masks, Polygon tool (`P`), AI cutout (SAM 2 / RVM), brush fixes, and one-click "Blur this area". |
| **Tracking** | Crosshair | Visual clips | Optical point and planar tracking, confidence strip, and object follow. |
| **Effects** | Wand | Visual clips | 50+ GPU shader effects, AI depth effects, face filters, parameter keyframing. |
| **Audio FX** | AudioLines | Audio clips | Parametric EQ, Compressor, Noise Gate, Limiter, Reverb, Pitch, Voice Changers. |
| **Transition** | ChevronsRight | Cut overlaps | Transition type, duration, ease curve, and direction. |

---

## Copy & Paste Attributes

When you dial in the perfect look, color grade, or audio cleanup on one clip, you do not need to repeat the steps across your timeline:

1. Select the configured clip and press **Ctrl+Alt+C** (`Cmd+Alt+C`).
2. Select one or more target clips across any track.
3. Press **Ctrl+Shift+V** (`Cmd+Shift+V`) to open the **Paste Attributes** dialog.
4. Check the specific properties you wish to transfer:
   - Video Transform (Position, Scale, Rotation)
   - Video Effects Stack
   - Color Grade & LUT
   - Masks & Trackers
   - Audio Volume & Equalizer
   - Speed Curves & Retiming
5. Click **Paste**. Drift updates all selected clips simultaneously.
