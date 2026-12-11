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
| **Trim start to playhead** | `Q` | Drops everything before the playhead. Following clips close up only when ripple is on. |
| **Trim end to playhead** | `W` | Drops everything after the playhead. Following clips close up only when ripple is on. |
| **Merge Clips** | `Ctrl+M` | Combines adjacent split segments back into a single continuous clip. |
| **Nudge Frame** | `Alt+Left` / `Alt+Right` | Shifts the selected clip backward or forward by exactly 1 frame. |
| **Next / Previous Cut** | `Alt+Down` / `Alt+Up` | Jumps the playhead directly to the next or previous edit cut point. |
| **Link / Unlink Audio** | `Ctrl+Shift+L` / `Ctrl+Shift+U` | Groups or ungroups video and audio streams so they move together or independently. |
| **Separate Audio** | `Ctrl+Shift+S` | Pulls the audio track out of a video clip onto its own standalone audio track. |
| **Duplicate** | `Ctrl+D` | Duplicates selected clips. |
| **Copy effects / Paste effects** | `Ctrl+Alt+C` / `Ctrl+Shift+V` | Copies the effect stack and pastes it onto other clips. |
| **Paste attributes** | `Ctrl+Alt+V` | Opens **Paste Attributes** so you can choose what to transfer. |

---

## Property Inspector Tabs Directory

| Tab | Icon | Applies To | Key Capabilities |
|---|---|---|---|
| **General** | Info | All clips | Clip label, start time, duration, source file path, in/out trim bounds. |
| **Transform** | Maximize | Visual clips | 2D/3D Position, Scale, Rotation, Opacity, Pivot point, Flip Horizontal/Vertical, 3D Gizmo. |
| **Text** | Type | Text & Titles | Typography, multi-layer shading stack (fills, strokes, shadows, glows, extrusions), gradient sweeps, animation presets. |
| **Shape** | Shapes | Shapes | Vector path geometry, fill/stroke styling, corner roundness, animated dash offsets. |
| **Motion** | Layers | Lottie / Vector | Vector playback progress, looping, frame rate, vector recoloring. |
| **3D Model** | Box | `.glb` | 3D lighting, rotation, camera projection, scale, material textures. |
| **PDF** | FileText | Vector PDFs | Pages, layout (**Column**, **Row**, or **Grid**), **Scroll X**, **Scroll Y**, and **Zoom**. |
| **Procedural** | Box | Procedural clips | Adjust the generated visual. |
| **Generator** | Asterism | Generators | Adjust the generated picture. |
| **Subtitles** | Captions | Subtitle cues | Edit caption lines and their timing. |
| **Captions** | Sparkles | Subtitle cues | Pick an animated caption style. |
| **Camera** | Video | 3D Scenes | 3D camera pan, tilt, roll, and focal depth. |
| **Stabilization** | LocateFixed | Video clips | Handheld camera shake removal and gyro smoothing. |
| **Animation** | Sparkles | Visual clips | Preset In/Out/Loop entrance and exit animations (Pop, Bounce, Fade, Slide). |
| **Audio** | Volume | Audible clips | Volume, pan, and noise removal. Fades are on the Animation tab. |
| **Speed** | Gauge | Retimable clips | Constant speed multipliers, speed curve velocity presets, custom Bezier graphs, freeze frames. |
| **Blending** | Blend | Visual clips | Blend modes: Normal, Multiply, Screen, Overlay, Add, Darken, Lighten, Color Dodge. |
| **Masks** | Mask | Visual clips | Geometric masks, polygon tool (`P`), AI cutout (SAM 2 / RVM), brush fixes, and **Blur this area**. |
| **Effects** | Wand | Visual clips | 76 GPU effects, depth effects, face filters, and parameter keyframing. |
| **Audio FX** | AudioLines | Audio effect adjustments | EQ, Compressor, Noise Gate, Limiter, Reverb, and voice changers. |
| **Transition** | ChevronsRight | Cut overlaps | Transition type, duration, ease curve, and direction. |

---

## Copy & Paste Attributes

When you dial in the perfect look, color grade, or audio cleanup on one clip, you do not need to repeat the steps across your timeline:

1. Select the configured clip and press **Ctrl+Alt+C** (`Cmd+Alt+C`).
2. Select one or more target clips.
3. Press **Ctrl+Alt+V** (`Cmd+Alt+V`) to open **Paste Attributes**. **Ctrl+Shift+V** pastes effects directly, with no dialog.
4. Check what to transfer:
   - **Transform (motion, position, scale, opacity)**
   - **Speed / Retime**
   - **Video Effects**
   - **Volume & Fades**
   - **Audio Effects**
   - **Transitions**, when the source clip has any
5. Click **Paste**.
