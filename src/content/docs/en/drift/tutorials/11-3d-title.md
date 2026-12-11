---
sidebar_position: 11
title: "11. Build a 3D Title"
description: Turn a text clip into extruded 3D text, then place it with the 3D workspace's outliner, viewport, and camera.
---

# Build a 3D Title

A title starts as a text clip in **Edit**. **3D text** extrudes it and makes it a 3D layer. The **3D** workspace is where you place that layer. The workspace does not include the Text inspector, so set the extrusion before you switch, or switch back when you need those sliders.

If **3D** is missing from the header, **Experience with video editing** is probably **First time**, which hides Studio workspaces. Turn **3D** back on under **Settings → Personalize → Workspaces in the switcher**. See [Workspaces](../workspaces/overview) and [3D](../workspaces/3d).

![3D viewport with the clip plane and the axis gizmo](../assets/viewport-3d.avif)

## 1. Add the text

1. Stay on **Edit** (`Alt+1`).
2. In **Assets**, open the **Text** tab and click a style. That drops a text clip on the timeline.
3. Select the clip. In **Properties**, open the text controls and edit the words.

More type controls: [Text and titles](../clip-tools/text-and-titles).

## 2. Extrude it

1. In the same text controls, turn on **3D text**. The switch tooltip is **Draw the text as a solid instead of flat**.
2. Turning it on also makes the clip a **3D layer** and tilts it so the depth reads.
3. Set **Depth**, **Bevel size**, and the light sliders on that section: **Light direction**, **Light height**, **Light intensity**, and **Ambient light**. If the panel says **Drawn flat**, the extrusion could not be built and the reason is in that line.

## 3. Place it in the 3D workspace

1. Open **Studio → 3D**. There is no `Alt+number`.
2. In **3D Outliner**, the title is under **Layers** while the playhead is over the clip. Click the row to select it. Double-click to frame it in the **3D Viewport**.
3. **Preview** is the program picture. **3D Viewport** is the scene you orbit.
4. **3D Transform** moves, rotates, and scales the layer.
5. On the **Camera** tab, **Add camera** adds a camera track, or another camera clip at the playhead if a camera track already exists.

**View & Lights → Lights** edits lights on a 3D model. For this title, the light sliders are the ones on **3D text**, back in Edit's text controls.