---
sidebar_position: 14
title: "14. Design a Custom Workspace"
description: Build a panel layout in Settings, save it, and switch to it from the Everyday menu.
---

# Design a Custom Workspace

A workspace is a saved split of panels. This walk makes a new one. The controls are on [Workspaces](../workspaces/overview).

![Workspace designer with the panel palette](../assets/workspaces-settings.avif)

## 1. Open the designer

1. Click the workspace chip in the header.
2. Choose **Customize layouts in Settings…**.

That opens **Settings** on **Workspaces**. You can also open Settings and pick **Workspaces** yourself.

The page says: drag a panel onto an edge of another block to split it, or onto its middle to add a tab. Nothing in the editor changes until you click **Save**.

**Workspace orientation** on the same page is separate. **Auto (follow canvas)**, **Landscape**, and **Portrait** choose whether Edit shows its portrait alternative. They do not design the layout.

## 2. Make the layout

1. Click **New**. The draft is named **New workspace** and starts as a single **Preview**. The row says **Not saved yet**.
2. Click **Rename**, type a name, and press Enter. Escape leaves the previous name.
3. Drag panels from **Panels**, **Library tabs**, or **Inspector tabs** onto the canvas. An edge splits the block. The middle adds a tab.
4. Drag a panel back onto that strip to remove it. Right-click a placed panel for **Default tab**, **Make active tab**, or **Remove**.
5. Click **Save**. **Cancel** drops the draft. If you leave with unsaved changes, choose **Save**, **Discard**, or **Keep editing**.

## 3. Use it

1. Click **Set active**. The header chip shows the new name.
2. Open the header menu. The layout is under **Everyday**, after the built-in workspaces. It has no `Alt+number`, because those keys are the first nine entries in the full list and the built-in list already fills them.
3. `Ctrl+Alt+Right` and `Ctrl+Alt+Left` still step through the full list, including this one.

## 4. Copy, reset, delete

- **Duplicate** saves **‹name› copy**. The copy is not built-in.
- **Delete** is only on layouts you created. The button asks you to click **Confirm delete**. Deleting the active layout returns you to **Edit**.
- Built-in layouts have no Delete. After you save a change to one, it is tagged **Modified** and **Reset** restores the original.

**Window** adds another window. The first stays **Main window**. A later window can be titled, sent to a screen, and set to **Fullscreen**. The hint on that row is to use a Preview-only fullscreen window as a second-monitor output.