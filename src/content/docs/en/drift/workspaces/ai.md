---
sidebar_position: 8
title: AI
description: Watch an agent work. The preview and timeline sit beside the agent log, agent views, and an audio sheet.
---

# AI

Use AI when an assistant on this computer is editing the project and you want its log, the images it asks for, and an audio sheet in view. Shortcut: `Alt+7`. It is under **Studio** in the header menu.

**First time** under **Experience with video editing** hides it, and so does **None** under **Working with AI agents**. Turn it back on from **Workspaces in the switcher**. See [Workspaces](./overview).

![Agent log while agent access is off](../assets/agent-log.avif)

## Layout

The left side is about two thirds of the window. The right side is the rest.

| Region | Panels |
|---|---|
| Left, upper | **Preview** |
| Left, lower | **Timeline** and **Audio Sheet**, as tabs. **Timeline** is in front. |
| Right, upper | **Agent Log** and **Agent Views**, as tabs. **Agent Log** is in front. |
| Right, lower | **History** |

## Panels

| Panel | Job |
|---|---|
| **Preview** | The frame the agent is looking at. |
| **Timeline** | The sequence the agent is editing. |
| **Audio Sheet** | **Selected clip**, **Work area**, or **Whole timeline**. **Generate** builds the sheet. **Frame strip** and **Sound tags** choose what goes in it. The summary can show integrated LUFS, loudness range, true peak (dBTP), gaps, clipping, events, and whether cuts are in sync. **Sections**, **Sounds**, and **Find** filter the list. **Export PNG…** saves the sheet. **Sound tags** needs a sound-tag add-on; **Get add-ons** is there when it is missing. |
| **Agent Log** | Tool calls for this session. The status line reads **Agent access is off**, **Access is on**, or **Listening on** an address. **Connect an agent…** opens agent access. **Clear log** empties the list. |
| **Agent Views** | Images the agent requested this session, such as frames, audio sheets, and captures. Empty, it says **No images yet.** |
| **History** | The undo list, so you can step back through what the agent changed. |