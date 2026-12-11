---
sidebar_position: 15
title: Audio effect maker
description: Build an audio effect from pedals and modulators, then install it into the audio effects browser.
---

# Audio effect maker

Use Audio effect maker to build an audio effect from pedals, splits, and modulators. It has no `Alt+number`. Open it from **Studio**. The workspace name in the header is **Audio effect maker**.

**First time** under **Experience with video editing** hides it. **Working with AI agents** does not. See [Workspaces](./overview).

![Audio effect rack with filter, delay, and an LFO](../assets/audio-forge-graph.avif)

## Layout

Three columns, matching Video effect maker. The inspector takes more of the right column than the preview does.

| Region | Panels |
|---|---|
| Left | **Audio Forge Pedals** |
| Center, upper | **Audio Forge Graph** |
| Center, lower | **Timeline** |
| Right, upper | **Preview** |
| Right, lower | **Audio Forge Inspector** |

## Panels

| Panel | Job |
|---|---|
| **Audio Forge Pedals** | Pedals, splits, and modulators, grouped by category. **Search pedals** filters the list. Click one to drop it at the center of the graph. |
| **Audio Forge Graph** | The rack. The new-document button's tooltip is **New audio effect**. **Open a saved audio effect**, **Undo**, and **Redo** are icon buttons. **Install** puts it in the audio effects browser. If that name is already installed, Drift asks **Replace it with this version?** **Export** offers **Export .driftfx…** and **Export folder…**. Undo here is the rack's own history, not the project's. |
| **Preview** | Picture for the sequence while you audition the effect. |
| **Audio Forge Inspector** | Audition controls, then tabs **Node**, **Sliders**, and **Details**. |
| **Timeline** | The sequence, under the graph. |

## Starting rack

**New audio effect** starts as a small working rack, not an empty one:

- A **Filter** pedal, starting in **Low-pass**. **Mode** can be **Low-pass**, **High-pass**, or **Band-pass**, with **Cutoff** and **Resonance**.
- A **Delay** pedal. **Mix** is on a slider.
- An **LFO** modulator routed to the filter's **Cutoff**.