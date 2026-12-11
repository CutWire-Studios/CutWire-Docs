---
sidebar_position: 7
title: Timeline & track sequencing
description: "Master Drift's multi-track timeline: snapping, ripple editing, marquee selection, transform layers, markers, and work areas."
---

# Timeline & track sequencing

The timeline along the bottom of the window is your multi-track sequencing canvas. It orchestrates video clips, audio beds, titles, adjustment layers, and subtitles into a cohesive composition.

![Timeline with tracks, playhead, and toolbar](./assets/timeline.avif)

---

## Tracks & Layer Hierarchy

Tracks in Drift follow a strict top-down visual hierarchy: **clips on higher-numbered tracks render on top of lower tracks**.

| Track Type | Content | Header Controls |
|---|---|---|
| **Video Track** | Video files, images, 3D models, vector shapes | **Eye icon** (hide/show), **Lock icon** (prevent accidental edits) |
| **Adjustment Track** | Color grades, blur masks, depth effects | Applies effects to all underlying visual tracks |
| **Transform Layer** | Bracketed group controller | Scales, rotates, and moves all covered tracks simultaneously |
| **Text Track** | Motion typography, title cards, lower thirds | Independent styling and animation |
| **Subtitle Lane** | Speech captions and `.srt` cues | Synchronized cue blocks with inline text editing |
| **Audio Track** | Voiceover, sound effects, background music | **Speaker icon** (mute), **Solo icon** (`S`), Volume fader |

### Automatic Track Creation
You do not need to pre-create empty tracks. Dragging any media asset, sticker, or text clip above or below existing tracks displays an **insertion line** and creates a new track automatically upon drop.

---

## Transform Layers (Group Transforms)

When you have a complex multi-layer scene (e.g. picture-in-picture with multiple cameras, text callouts, and background graphics) and want to animate them together:

1. Right-click a track header and choose **Add transform layer above**. On a clip, the menu item is **Add transform layer**. With several clips selected it is **Transform together** (`Ctrl+G`).
2. A bracketed layer header appears spanning your designated tracks.
3. Select the Transform Layer and adjust **Scale**, **Position**, or **Rotation** in the Properties panel (or use the on-screen 3D gizmo).
4. Every track enclosed within the bracket moves, scales, and turns in unison!

---

## Snapping & Magnetic Alignment

Snapping ensures edit cuts and clips line up with sample accuracy:

- Click the **Magnet icon** on the timeline toolbar (or press `N`) to toggle snapping.
- When active, dragging clip edges or moving clips causes them to magnetically click against:
  - Neighboring clip start and end points
  - The playhead position
  - Timeline markers and bookmarks
  - In/Out work area points
- A live **Snap Guide line** appears across tracks to indicate exact boundary alignment.

---

## Ripple Editing & Fast Trimming

Drift provides two complementary ways to edit:

### Normal Mode
Trimming a clip edge changes its duration, leaving a blank gap on the timeline. Subsequent clips stay where they are.

### Ripple Mode (Close Gaps)
When the **Ripple toggle** is enabled on the toolbar:
- Dragging a clip's tail inward automatically pulls all downstream clips to the left, closing the gap immediately.
- Deleting a clip (`Delete` or `Backspace`) closes the hole left behind.
- **Playhead trims** (these close the gap only while ripple is on):
  - **Q (Trim start to playhead)**: Drops everything on the selected clip before the playhead.
  - **W (Trim end to playhead)**: Drops everything on the selected clip after the playhead.

---

## Marquee Multi-Selection

To manipulate multiple clips across various tracks at once:
1. Click and drag on any empty space between tracks on the timeline.
2. A blue selection rectangle (marquee box) expands under your cursor.
3. Any clip that intersects the marquee box becomes selected.
4. Move, duplicate (**Ctrl+D**), cut (**Ctrl+X**), or delete (**Delete**) the entire group in a single action.

---

## Markers & In/Out Work Areas

### Timeline Markers
Markers let you tag beats in music, sync points, or notes for revision:
- Press **M** to drop a bookmark marker at the current playhead position.
- Press **Shift+M** to jump the playhead to the **Next Marker**.
- Press **Ctrl+Shift+M** to jump to the **Previous Marker**.
- Right-click any marker to add a text note or change its color.

### In/Out Work Areas
Define an active editing span:
- Press **I** to set **Mark In**.
- Press **O** to set **Mark Out**.
- Press **Shift+I** / **Shift+O** to jump directly to the In or Out point.
- Press **Alt+X** to clear the In/Out bounds.
- Press **Ctrl+L** to toggle continuous looping between In and Out points.
- When exporting, you can choose to render only the In/Out work area instead of the full timeline.

---

## Clip Context Menu

Right-clicking any clip on the timeline displays instant shortcuts:

- **Split at current time** (scissors button). **S** splits the selection, or every track, at the playhead.
- **Detach audio** (`Ctrl+Shift+S`): pulls the clip's sound onto its own track.
- **Link** (`Ctrl+Shift+L`) / **Unlink video and audio** (`Ctrl+Shift+U`).
- **Freeze frame**: holds the frame at the playhead.
- **Copy effects** (`Ctrl+Alt+C`), **Paste effects** (`Ctrl+Shift+V`), and **Paste attributes…** (`Ctrl+Alt+V`).
