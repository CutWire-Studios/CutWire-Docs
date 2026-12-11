---
sidebar_position: 1
title: Workspaces
description: Switch the header layout for each stage of a video, hide the ones you do not need, and design your own.
---

# Workspaces

A workspace is a saved arrangement of panels. The project does not change when you switch. Only which panels are on screen, and how they are split, changes.

Open one from the header chip, with `Alt+1` through `Alt+9`, or with `Ctrl+Alt+Left` and `Ctrl+Alt+Right`. Each built-in layout is described on its own page:

| Workspace | Shortcut | Page |
|---|---|---|
| Edit | `Alt+1` | [Edit](./edit) |
| Edit (Portrait) | `Alt+2` | [Edit (Portrait)](./edit-portrait) |
| Source Lab | `Alt+3` | [Source Lab](./source-lab) |
| Audio | `Alt+4` | [Audio](./audio) |
| Record | `Alt+5` | [Record](./record) |
| Subtitles | `Alt+6` | [Subtitles](./subtitles) |
| AI | `Alt+7` | [AI](./ai) |
| Color | `Alt+8` | [Color](./color) |
| Keyframes | `Alt+9` | [Keyframes](./keyframes) |
| Masking & Tracking | — | [Masking & Tracking](./masking-and-tracking) |
| 3D | — | [3D](./3d) |
| Procedural | — | [Procedural](./procedural) |
| Video effect maker | — | [Video effect maker](./video-effect-maker) |
| Audio effect maker | — | [Audio effect maker](./audio-effect-maker) |

The number is the position in the full workspace list, starting at 1. Hiding a workspace does not renumber the others. Layouts you add are appended after the built-in list, so they have no `Alt+number`.

On macOS the same chords display with Option for Alt and Command for Ctrl.

## Header switcher

The chip in the header shows the name of the **active** workspace. Its tooltip is **Switch workspace**. Click it to open the menu.

The menu is split in two:

| Group | Workspaces |
|---|---|
| **Everyday** | Edit, Edit (Portrait), Source Lab, Audio, Record, Subtitles, Color, Keyframes, Masking & Tracking, and any layout you create. |
| **Studio** | AI, 3D, Procedural, Video effect maker, and Audio effect maker. |

**Studio** is a submenu, so the everyday list stays short. A check mark sits on the active workspace. Shortcuts shown beside a name follow the full list, not the group. AI is under Studio and is still `Alt+7`.

The last item, **Customize layouts in Settings…**, opens Settings on the Workspaces page.

After a panel jumps you into another workspace, a pill appears beside the chip: **← Back to** the workspace you left. Click it to return.

## Previous and next

**Previous workspace** is `Ctrl+Alt+Left`. **Next workspace** is `Ctrl+Alt+Right`. They step through the full list in order and wrap at the ends. Hidden workspaces are included.

## Hiding workspaces

Open **Settings**, then **Personalize**, and use **Workspaces in the switcher**. Each workspace has a switch. **Edit** is always on. You cannot hide it.

A hidden workspace leaves the header menu. It stays reachable from search (`Ctrl+K`) and from its `Alt+number` shortcut, if it has one.

Two Personalize choices rewrite that list for you. You can turn any workspace back on afterwards, except you cannot turn Edit off.

| Setting | Choice | What it hides |
|---|---|---|
| **Experience with video editing** | **First time** | The Studio workspaces: 3D, Procedural, Video effect maker, Audio effect maker, and AI. **Some experience** and **Pro** show them again. |
| **Working with AI agents** | **None** | The AI and Procedural workspaces, and the Ask button in the header. **Some** and **Lots** show those workspaces again, unless experience is still **First time**. |

**First time** is the stronger hide. Leaving **None** does not bring AI or Procedural back while experience is still **First time**.

## Portrait alternative

**Workspace orientation** is on the Workspaces settings page:

| Choice | What you see |
|---|---|
| **Auto (follow canvas)** | Portrait when the project canvas is taller than it is wide. Landscape otherwise. |
| **Landscape** | The active workspace's own panels. |
| **Portrait** | The portrait alternative, when the active workspace has one. |

Only **Edit** ships with a portrait alternative, and that alternative is **Edit (Portrait)**. While Edit is active and the orientation resolves to portrait, the panels on screen are Edit (Portrait)'s layout. The header chip still says **Edit**, because the active workspace did not change.

You can also select **Edit (Portrait)** itself (`Alt+2`). That makes it the active workspace, whether or not the canvas is tall.

## Workspace designer

![Workspace designer with the panel palette](../assets/workspaces-settings.avif)

Settings → **Workspaces** → **Layout designer**, or **Customize layouts in Settings…** on the header menu.

Nothing in the editor changes until you click **Save**. The page says so: drag a panel onto an edge of another block to split it, or onto its middle to add a tab.

The list on the left shows every workspace. A row can be tagged **Built-in**, **Modified**, or **Active**.

| Button | What it does |
|---|---|
| **New** | Starts an unsaved layout named **New workspace**, with one Preview panel. |
| **Duplicate** | Saves a copy named **‹name› copy**. The copy is not built-in, and it does not keep a portrait alternative. |
| **Rename** | Edits the name in the list. Enter keeps it. Escape leaves the old name. |
| **Delete** | Asks you to click **Confirm delete**. Built-in workspaces have no Delete button. Deleting the active layout returns you to Edit. |
| **Reset** | Shown when a built-in layout has been modified. Restores the original preset. |
| **Set active** | Makes the selected layout the one in the editor. |
| **Save** | Writes the draft. Enabled when there are changes and the layout is valid. |
| **Cancel** | Drops the draft. |

Unplaced panels sit in three groups: **Panels**, **Library tabs**, and **Inspector tabs**. Drag one onto the canvas. Drag a placed panel back onto that strip to remove it. Right-click a panel to set its **Default tab**, **Make active tab**, or **Remove** it.

**Window** adds another window. The first window is **Main window** and cannot be removed. Extra windows have a **Window title**, a screen (**Any screen** or a named display), and a **Fullscreen** switch. A Preview-only fullscreen window is the second-monitor output.

If you switch layouts with unsaved changes, Drift asks you to **Save**, **Discard**, or **Keep editing**.

## Where to go next

- [The interface](../interface) for the header, assets, preview, properties, and timeline.
- [Hotkeys](../hotkeys) for the full shortcut list.
- [Settings](../settings) for the rest of Preferences.