---
sidebar_position: 4
title: The interface
description: "Overview of the Drift user interface: header controls, global search, panel layout, and dedicated workspaces."
---

# The interface

Drift’s main window is a flexible, GPU-accelerated workspace: assets on the left, preview in the center, properties on the right, and the timeline along the bottom.

![Drift main window layout](./assets/main-window.avif)

---

## Header

The top bar holds project management, workspace selection, global search, and export controls:

| Control | What it does | Shortcut |
|---|---|---|
| **Project pill** | Shows current project name and dirty/saved state. Click to access Recent Projects, **New project**, **Open…**, **Save As…**, and **Project properties**. | `Ctrl+O`, `Ctrl+S` |
| **Workspace Switcher** | Switch panel layouts. Everyday and Studio are separate groups in the menu. | `Alt+1` … `Alt+9` for the first nine in list order |
| **Search (`Ctrl+K`)** | Universal instant search. Jump straight to any tool, panel, effect, transition, or command. | `Ctrl+K` |
| **Extras / Marketplace** | Opens the Addon Manager to install fonts, stickers, audio effects, LUTs, and AI models. | — |
| **Theme** | Switch between Dark and Light control-room color schemes. | — |
| **Export** | Opens the hardware-accelerated [export](./export) dialog. | `Ctrl+E` |

---

## Workspaces

The header chip switches layouts. `Alt+1` through `Alt+9` select the first nine workspaces in list order. `Ctrl+Alt+Left` and `Ctrl+Alt+Right` step through that list. Full rules, hiding, the portrait alternative, and the designer are in [Workspaces](./workspaces/overview).

| Workspace | Key | Page |
|---|---|---|
| **Edit** | `Alt+1` | [Edit](./workspaces/edit) |
| **Edit (Portrait)** | `Alt+2` | [Edit (Portrait)](./workspaces/edit-portrait) |
| **Source Lab** | `Alt+3` | [Source Lab](./workspaces/source-lab) |
| **Audio** | `Alt+4` | [Audio](./workspaces/audio) |
| **Record** | `Alt+5` | [Record](./workspaces/record) |
| **Subtitles** | `Alt+6` | [Subtitles](./workspaces/subtitles) |
| **AI** | `Alt+7` | [AI](./workspaces/ai) |
| **Color** | `Alt+8` | [Color](./workspaces/color) |
| **Keyframes** | `Alt+9` | [Keyframes](./workspaces/keyframes) |
| **Masking & Tracking** | — | [Masking & Tracking](./workspaces/masking-and-tracking) |
| **3D** | — | [3D](./workspaces/3d) |
| **Procedural** | — | [Procedural](./workspaces/procedural) |
| **Video effect maker** | — | [Video effect maker](./workspaces/video-effect-maker) |
| **Audio effect maker** | — | [Audio effect maker](./workspaces/audio-effect-maker) |

On macOS those chords display with Option for Alt and Command for Ctrl.

---

## Assets panel (left)

The assets library organizes media and creative resources into dedicated tabs:

- **Media**: Project bins, folders, format metadata, and scene detection.
- **Text**: Title styles, animated typography, and user presets.
- **Subtitles**: Auto-caption generator powered by Whisper AI and `.srt`/`.vtt` file import.
- **Speech**: Text-to-Speech (TTS) with neural voices and voice cloning.
- **Stickers & Shapes**: Emoji library, SVG vector shapes, and animated stickers.
- **Masks**: Geometric shapes and AI subject segmenters.
- **Scenes**: Automatic cut-point scene detection for raw footage.
- **Effects**: 50+ GPU shaders, depth effects, face filters, and stylize effects.
- **Templates**: Pre-designed multi-layer motion graphics.
- **Transitions**: 25+ GPU wipes, zooms, dissolves, and glitch transitions.
- **Audio FX**: EQ, compression, reverb, delay, distortion, and voice changers.

---

## Preview (center)

The central preview runs on Drift's unified compositor: **what you see in the viewport is 100% identical to what exports**.

Controls include:
- **Transform Gizmo**: On-canvas 2D and 3D translation (`T`), rotation (`R`), scale (`E`), and anchor points.
- **Composition Guides (`G`)**: Rule of thirds, title safe, action safe, and custom grid markers.
- **Quality Selector**: Full, Half, Quarter, 1/8 Eco (for low-power laptops), and Auto.
- **Playback Rate**: 0.25× to 4.0× shuttle with pitch-preserved audio.
- **Decode Engine**: Hardware GPU decoding vs CPU software decode with fallback protection.
- **Fullscreen**: Immersive preview with auto-fading on-screen display (OSD) transport controls.

---

## Properties inspector (right)

Shows deep controls for whatever item is selected on the timeline:

- **General**: Clip duration, source timecode, file path, and track assignment.
- **Transform**: Position, scale, rotation, opacity, anchor point, and 3D orientation.
- **Text / Subtitles**: Typography, shading layer stack (fills, strokes, shadows, glows, extrusions), gradients, and kinetic animators.
- **Audio**: Volume, pan, pitch shift, fade in/out curves, and AI neural denoise.
- **Speed**: Constant speed multipliers, speed curve presets, and Bezier velocity graphs.
- **Masks & Tracking**: Vector polygons, AI cutouts, brush touchups, and optical motion tracking.
- **Effects & Audio FX**: Active effect stacks, parameter sliders, and preset management.
- **Blending**: Photoshop-style blend modes (Screen, Multiply, Overlay, etc.).

---

## Timeline (bottom)

The multi-track timeline supports unlimited video, audio, adjustment, and subtitle tracks:

- **Tools**: Select (`V`), Cut (`B`), Split (`S`), Trim start to playhead (`Q`), Trim end to playhead (`W`). `Q` and `W` close the gap only when ripple is on.
- **Snapping** (`N`) and **Ripple**: clip edges stick, and gaps close while ripple is on.
- **Transform Layers**: Bracketed track headers that transform multiple tracks simultaneously.
- **Marquee Selection**: Drag on empty space to box-select multiple clips.
- **Markers & In/Out**: Timeline bookmarks (`M`) and export render bounds (`I` / `O`).
- **History**: Full non-destructive undo/redo (`Ctrl+Z` / `Ctrl+Shift+Z`) with visual history list.
