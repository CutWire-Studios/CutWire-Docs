---
sidebar_position: 12
title: "12. Make a Simple Effect in Forge"
description: Start from the Video effect maker's tint graph, change the amount, and install it into the effect browser.
---

# Make a Simple Effect in Forge

**Video effect maker** opens on a working effect, not an empty graph. This walk changes that tint and installs it. The panels are documented on [Video effect maker](../workspaces/video-effect-maker).

If the workspace is hidden, **Experience with video editing** is **First time**. Turn **Video effect maker** back on under **Settings → Personalize → Workspaces in the switcher**.

![Forge graph with a tint node between video and output](../assets/forge-graph.avif)

## 1. Open the maker

1. In the header, open **Studio** and choose **Video effect maker**. There is no `Alt+number`.
2. **Forge Nodes** is on the left, **Forge Graph** over the **Timeline** in the center, and **Preview** over **Forge Inspector** on the right.

## 2. Start an effect

1. On **Forge Graph**, select the **Effect** chip if it is not already selected.
2. Click the new-document button. Its tooltip is **New effect**.
3. The graph is three nodes: **Video** into **Tint** into **Output**. Tint washes the picture with a colour. **Color** and **Amount** are already sliders.

**Transition** and **Animation** have their own starting graphs. Stay on **Effect** for this walk.

## 3. Change the tint

1. Open **Forge Inspector** and select the **Sliders** tab.
2. Move **Amount**. **Preview** shows the wash. **Color** sets the wash colour.
3. Click a node in **Forge Nodes** if you want to add one. **Search nodes** filters the list. A click drops the node at the center of the graph. You do not need another node for this effect.

## 4. Install it

1. Click **Install**. The tooltip is **Install it into the effect, transition or animation browsers**.
2. If a document with that name is already installed, confirm **Replace it with this version?**
3. The effect is then available from the effect browser. **Export** can also write **Export .driftfx…** or **Export folder…**.