---
sidebar_position: 13
title: Procedural
description: Write a procedural clip in Lua, watch it in the preview and the 3D viewport, and read the console.
---

# Procedural

Use Procedural to edit the package behind a procedural clip: `main.lua`, its shaders, and the parameters the clip exposes. It has no `Alt+number`. Open it from **Studio**.

**First time** under **Experience with video editing** hides it. **None** under **Working with AI agents** hides it too. Turn it back on from **Workspaces in the switcher**. See [Workspaces](./overview).

![Procedural editor open on main.lua](../assets/procedural-editor.avif)

## Layout

The top is about two thirds of the window. The bottom is the console beside the timeline.

| Region | Panels |
|---|---|
| Top left | **Procedural Code** |
| Top center, upper | **Preview** |
| Top center, lower | **3D Viewport** |
| Top right | **Procedural Parameters** |
| Bottom left | **Procedural Console** |
| Bottom right | **Timeline** |

## Panels

| Panel | Job |
|---|---|
| **Procedural Code** | The package editor. The combo lists packages. A built-in one is marked **(read-only)**. Selecting a procedural clip opens its package. **New** creates a package. The name must be 1–48 letters, digits, or underscores. **Create** writes `main.lua` plus a surface shader: a sphere whose **Radius**, **Speed**, and **Tint** you can change. **Duplicate to edit** copies a read-only package so you can change the copy. **Apply** (`Ctrl+S`) validates, installs, and refreshes the preview. **Check** validates without installing. **Revert** reloads the package from disk. **Add clip** places a clip of this package at the playhead. **Add** can add a shader pair. |
| **Preview** | The flat picture of the clip. |
| **3D Viewport** | The same object in the 3D view. |
| **Procedural Parameters** | Package, seed, and parameters for the selected procedural clip. This is the same set as the Properties procedural tab. Empty, it says **Select a procedural clip**. |
| **Procedural Console** | Output from the last **Apply** or **Check**: Lua errors, `print` output, and shader compile logs, plus what the selected clip last reported. |
| **Timeline** | The sequence. **Add clip** inserts here at the playhead. |