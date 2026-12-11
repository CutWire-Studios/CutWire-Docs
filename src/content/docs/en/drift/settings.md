---
sidebar_position: 13
title: Settings & preferences
description: "Configure Drift preferences: canvas layouts, graphics APIs, hardware decode, preview background, updates, and Agent access (MCP)."
---

# Settings & preferences

Project parameters, rendering behavior, hardware acceleration, and AI settings are managed in **Settings** (the gear in the header, or `Ctrl+,`).

![Settings tab](./assets/settings.avif)

---

## Canvas size

Canvas size is not a Settings page. Open **Video → Size, aspect & frame rate…** in the header. Qualities are **4K**, **1440p**, **1080p**, and **720p**. **Custom** is any size. **Crop canvas** is in the same Video menu.

---

## Preview & Viewport Settings

- **Show guides** (`G`): Built-in sets are **Rule of thirds**, **Center cross**, **Safe margins**, **9:16 frame**, **4:5 frame**, and **1:1 frame**.
- **Background**:
  - **Solid color**, with a **Background colour** swatch.
  - **Transparent**. The preview draws a checkerboard.
  - **Blur**, with **Blur strength** and **Blur scale**.
- **Preview quality**: **Full**, **Half**, **Quarter**, **1/8 (Eco)**, or **Auto**.
- **Decoding**: **Auto**, **Software**, or a **Hardware** decoder that opens on this machine.

---

## Graphics API & Performance

Under **Performance**:
- **Interface graphics API**: **OpenGL (recommended)**, **Direct3D 11 (Windows default)**, **Direct3D 12**, **Vulkan**, or **Metal (macOS default)**. A choice that does not start falls back to OpenGL. It takes effect after restart.
- **Graphics card**: Which graphics card Drift runs on. It takes effect after restart.

---

## Agent Access (Drift MCP Server)

Drift features built-in support for the **Model Context Protocol (MCP)**, allowing AI coding assistants (such as Cursor or Claude Code) and autonomous agents to edit projects programmatically:

- **Agent access** is under **Settings → AI & Cloud**. **Allow for this session** lets a program on this computer edit the project. The key stays the same between sessions. **New key** replaces it.
- `drift --mcp-stdio` serves the same connection on standard input and output.
- `drift --headless` runs without a window.

---

## Updates & Software Maintenance

- **Check for updates on startup** is on the **About** page.
- **Check now** runs the check immediately.
