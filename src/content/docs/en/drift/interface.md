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
| **Workspace Switcher** | Switch between specialized panel layouts (Edit, Color, Source Lab, Tracking, etc.). | `Alt+1` … `Alt+9` |
| **Search (`Ctrl+K`)** | Universal instant search. Jump straight to any tool, panel, effect, transition, or command. | `Ctrl+K` |
| **Extras / Marketplace** | Opens the Addon Manager to install fonts, stickers, audio effects, LUTs, and AI models. | — |
| **Theme** | Switch between Dark and Light control-room color schemes. | — |
| **Export** | Opens the hardware-accelerated [export](./export) dialog. | `Ctrl+E` |

---

## Workspaces

Drift includes dedicated workspaces tailored for specific post-production stages. Switch workspaces from the header or use shortcuts:

| Workspace | Key | Purpose |
|---|---|---|
| **Edit** | `Alt+1` | Default multi-track timeline, assets library, and inspector. |
| **Edit Portrait** | `Alt+2` | Vertical 9:16 layout optimized for TikTok, Reels, and Shorts creators. |
| **Source Lab** | `Alt+3` | Pre-editing, JKL shuttle logging, audio normalization, stabilization, and stream-copy trimming. |
| **Color** | `Alt+4` | Side-by-side Color Grading wheels, Curves, Looks browser, and real-time Video Scopes. |
| **Masking & Tracking** | `Alt+5` | AI subject cutout (SAM 2 / RVM), vector masking, optical motion tracking, and privacy blur. |
| **Keyframes** | `Alt+6` | Dope sheet lanes and visual Bezier curve graph editor with tangent handles. |
| **Subtitles** | `Alt+7` | Whisper AI speech-to-text auto-transcription, timing adjustments, and caption styling. |
| **Audio** | `Alt+8` | Multi-track Audio Mixer with track faders, pan, and BS.1770 broadcast loudness metering. |
| **Record** | `Alt+9` | Voiceover recording booth with input device selection and 3-2-1 countdown. |
| **AI** | — | Neural network hub for speech models, audio isolation, and super-resolution upscalers. |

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

- **Tools**: Select (`V`), Blade / Split (`B` / `S`), Ripple Trim Left (`Q`), Ripple Trim Right (`W`).
- **Snapping & Ripple**: Magnetic clip alignment and automated gap closing.
- **Transform Layers**: Bracketed track headers that transform multiple tracks simultaneously.
- **Marquee Selection**: Drag on empty space to box-select multiple clips.
- **Markers & In/Out**: Timeline bookmarks (`M`) and export render bounds (`I` / `O`).
- **History**: Full non-destructive undo/redo (`Ctrl+Z` / `Ctrl+Shift+Z`) with visual history list.
