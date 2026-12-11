---
sidebar_position: 13
title: "13. Write a Procedural Clip"
description: Create a procedural package from the built-in sphere template, apply it, and drop a clip on the timeline.
---

# Write a Procedural Clip

**Procedural** edits a package of Lua and shaders, then places a clip that runs it. The panels are on [Procedural](../workspaces/procedural).

The workspace is hidden when **Experience with video editing** is **First time**, and when **Working with AI agents** is **None**. Turn **Procedural** back on under **Settings → Personalize → Workspaces in the switcher**.

![Procedural editor open on main.lua](../assets/procedural-editor.avif)

## 1. Open Procedural

In the header, open **Studio** and choose **Procedural**. There is no `Alt+number`.

**Procedural Code** is on the left. **Preview** sits over the **3D Viewport**. **Procedural Parameters** is on the right. **Procedural Console** sits beside the **Timeline** along the bottom.

## 2. Create a package

1. Click **New**. The tooltip is **Create a minimal procedural package**.
2. Type a name of 1–48 letters, digits, or underscores, such as `Orb`, and click **Create**. Anything else is rejected with **Use 1-48 letters, digits or underscores for the name**.
3. The editor opens `main.lua`. The template is a sphere. Parameters are **Radius**, **Speed**, and **Tint**. A surface shader paints the sphere with the tint.
4. Click **Apply**, or press `Ctrl+S`. Apply validates, installs the package, and refreshes the preview. **Check** validates without installing. **Revert** reloads the files from disk.
5. Read **Procedural Console** if Apply reports a Lua error or a shader compile log.

## 3. Put it on the timeline

1. Click **Add clip**. A clip using this package appears at the playhead.
2. With that clip selected, **Procedural Parameters** shows the package, the seed, and **Radius**, **Speed**, and **Tint**. The same controls are on the Properties procedural tab in **Edit**.
3. **Preview** is the flat picture. **3D Viewport** shows the sphere in the scene view.

Built-in packages are marked **(read-only)** in the package list. **Duplicate to edit** copies one so you can change the copy.