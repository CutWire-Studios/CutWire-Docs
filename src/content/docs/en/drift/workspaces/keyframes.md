---
sidebar_position: 10
title: Keyframes
description: Edit animation in a lanes or curves view under the preview, with assets and properties still on screen.
---

# Keyframes

Use Keyframes when you are timing animation across several properties and want the graph under the preview. Shortcut: `Alt+9`. It is an Everyday workspace.

How to set a keyframe on a property is in [Keyframes](../clip-tools/keyframes).

![Keyframe lanes for transform and audio](../assets/keyframes.avif)

## Layout

The top half matches Edit's row. The bottom half is the keyframe editor over the timeline.

| Region | Panels |
|---|---|
| Top left | **Assets**, opening on the **Media** tab |
| Top center | **Preview** |
| Top right | **Properties** |
| Bottom, upper | **Keyframes** |
| Bottom, lower | **Timeline** |

## Panels

| Panel | Job |
|---|---|
| **Assets** | The library, opened on **Media**. |
| **Preview** | The frame at the playhead, so you can see the motion you are timing. |
| **Properties** | The same inspector as Edit. Diamonds on a property still set keyframes here. |
| **Keyframes** | The editor for the selected clip. **Lanes** shows keyframes as diamonds on lanes. **Curves** shows them as value curves. In Curves, **Normalize** scales every curve to fill the height, and **Handles** shows bezier handles on the focused curve. With Handles off, drag a curve to bend it. With no clip it says **Select a clip to edit its keyframes**. |
| **Timeline** | The sequence under the editor. |