---
sidebar_position: 13
title: Settings & preferences
description: "Configure Drift preferences: canvas layouts, graphics APIs, hardware decode, preview background, updates, and Agent access (MCP)."
---

# Settings & preferences

Project parameters, rendering behavior, hardware acceleration, and AI automation settings are managed in **Settings** (accessible via the Assets panel, the gear icon in the header, or the app menu).

![Settings tab](./assets/settings.avif)

---

## Canvas Layout & Video Size

| Setting | Options | Behavior |
|---|---|---|
| **Choose Layout…** | Platform dialog | YouTube (16:9, Shorts 9:16), Instagram (Reels, Stories, Feed, Square), TikTok, Facebook, X/Twitter, LinkedIn. |
| **Resolution Presets** | 4K (2160p), 1440p (2K), 1080p (Full HD), 720p | Standard pixel dimensions. |
| **Custom Size** | Custom Width × Height | Any custom aspect ratio or pixel resolution. |
| **Crop Canvas** | Interactive preview tool | Drag edges directly in the preview to reframe the project canvas visually. |

---

## Preview & Viewport Settings

- **Guides (`G`)**: Toggle Rule of Thirds, Center Crosshair, Title-Safe margins, Action-Safe margins, and custom alignment grids.
- **Background Mode**:
  - **Solid Color**: Black, dark grey, or custom hex color.
  - **Transparent Checkerboard**: Shows transparent canvas for exporting alpha channel graphics.
  - **Dynamic Blur**: Blurs the edges of the video to fill letterboxed/pillarboxed borders when 16:9 video is placed into a 9:16 canvas.
- **Preview Quality**: Full, Half, Quarter, 1/8 Eco, or Auto dynamic scaling.
- **Decode Engine**: Hardware GPU decoding vs CPU multi-threaded software decoding.

---

## Graphics API & Performance

Under **System ➔ Graphics**:
- **Rendering Backend**: Switch between **Vulkan**, **OpenGL**, **Metal** (macOS), or **Direct3D** (Windows).
- **GPU Device Selection**: On dual-GPU laptops (integrated Intel/AMD + dedicated NVIDIA RTX/Radeon), choose which GPU drives the compositing pipeline.
- **Hardware Acceleration**: Enable/disable NVDEC, QuickSync, VA-API, and VideoToolbox.

---

## Agent Access (Drift MCP Server)

Drift features built-in support for the **Model Context Protocol (MCP)**, allowing AI coding assistants (such as Cursor or Claude Code) and autonomous agents to edit projects programmatically:

- **Enable Agent Access**: Exposes a secure localhost JSON-RPC server.
- **Bearer Token**: Rotates dynamically each session for security.
- **Stdio Bridge**: Attach directly via command line with `drift --mcp-stdio`.
- **Headless Mode**: Run automated video assembly and batch rendering on servers without a display using `drift --headless`.

---

## Updates & Software Maintenance

- **Check on Startup**: Automatically checks GitHub releases for newer Drift versions upon launch.
- **Check Now**: Performs an immediate update query.
- When an update is ready, Drift downloads the delta package and installs it with a single click.
