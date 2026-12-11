---
sidebar_position: 14
title: Video effect maker
description: Build an effect, transition, or animation in a node graph, then install it into the browsers.
---

# Video effect maker

Use Video effect maker to build a video effect, a transition, or an animation from nodes. It has no `Alt+number`. Open it from **Studio**. The workspace name in the header is **Video effect maker**.

**First time** under **Experience with video editing** hides it. **Working with AI agents** does not. See [Workspaces](./overview).

![Forge graph with a tint node between video and output](../assets/forge-graph.avif)

## Layout

Three columns. The middle and the right are each split top and bottom.

| Region | Panels |
|---|---|
| Left | **Forge Nodes** |
| Center, upper | **Forge Graph** |
| Center, lower | **Timeline** |
| Right, upper | **Preview** |
| Right, lower | **Forge Inspector** |

## Panels

| Panel | Job |
|---|---|
| **Forge Nodes** | Every node the current kind offers, grouped by category. **Search nodes** filters the list. Click a node to drop it at the center of the graph. |
| **Forge Graph** | The document. Chips **Effect**, **Transition**, and **Animation** switch kind and open that kind's starting graph. The new-document button's tooltip is **New effect**, **New transition**, or **New animation**. **Open a saved Forge project**, **Undo**, and **Redo** are icon buttons. **Install** puts the document into the effect, transition, or animation browser. If that name is already installed, Drift asks **Replace it with this version?** **Export** offers **Export .driftfx…** and **Export folder…**. |
| **Preview** | The picture the graph produces. |
| **Forge Inspector** | Tabs **Node**, **Sliders**, **Details**, and **Code** for the Forge document. Exposed sliders land on **Sliders**. |
| **Timeline** | The sequence, under the graph. |

## Starting graphs

| Kind | What New builds |
|---|---|
| **Effect** | **Video** into **Tint** into **Output**. Tint washes the picture with a colour. **Color** and **Amount** are sliders. |
| **Transition** | A crossfade. **From clip** and **To clip** go into **Mix**. **Progress** goes through **Ease** into Mix's amount, and Mix goes to **Output**. |
| **Animation** | An eased fade. **Progress** goes through **Ease** into **Mix**. Mix fades the **Video** in from transparent, and the result goes to **Output**. Played out, it fades away.