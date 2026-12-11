---
draft: true
---

# Drift doc assets

Screenshots live here as `.avif`. Source PNGs were converted with `avifenc -q 55`.

```md
![Main window](./assets/main-window.avif)
```

From clip-tools pages use `../assets/…`.

## Files

| File | Used on | Source |
|---|---|---|
| `main-window.avif` | `intro.md`, `interface.md` | MainWindow.png |
| `layout-chooser.avif` | `getting-started.md`, `settings.md` | LayoutChooser.png |
| `assets-media.avif` | `media-library.md` | Assets Panel.png |
| `properties-general.avif` | `editing-clips.md` | Properties panel.png |
| `properties-transform.avif` | `getting-started.md` | Effects Panel.png |
| `timeline.avif` | `timeline.md` | Timeline.png |
| `preview-toolbar.avif` | `preview.md` | Preview.png |
| `text-inspector.avif` | `clip-tools/text-and-titles.md` | Properties Panel (text style tab).png |
| `stickers-shapes.avif` | `clip-tools/stickers-and-shapes.md` | Sticker Panel.png |
| `effects-browser.avif` | `clip-tools/effects.md` | Effects Panel.png |
| `templates.avif` | `clip-tools/templates.md` | Templates Panel.png |
| `transitions-browser.avif` | `clip-tools/transitions.md` | Transitions Panel.png |
| `transitions.avif` | `clip-tools/transitions.md` | Overlapping clips with transition.png |
| `audio-properties.avif` | `clip-tools/audio.md` | Audio Effects Panel.png |
| `speed-fade.avif` | `clip-tools/speed-and-motion.md` | Speed and Fade.png |
| `cutouts.avif` | `clip-tools/cutouts-and-masks.md` | Cutout Tab.png |
| `subject-cutout.avif` | `clip-tools/cutouts-and-masks.md` | Subject Cutout Dialog.png |
| `captions.avif` | `clip-tools/captions.md` | Subtitle editor panel.png |
| `keyframes.avif` | `clip-tools/keyframes.md` | Keyframe edit strip.png |
| `export-dialog.avif` | `export.md` | Export Dialog.png |
| `addons-extras.avif` | `addons.md` | Addon Manager.png |
| `settings.avif` | `settings.md` | Settings Panel.png |
| `shortcuts.avif` | `hotkeys.md` | Shortcuts tab.png |

### Tutorial screenshots

Generated from the debug build with mock media (`tests/data/preview-media`), one preview per run:

```sh
DISPLAY=:0 build/drift --preview=<Name> --preview-shot=/tmp/shots tests/data/text-reel.drift
avifenc -q 55 /tmp/shots/<Name>.png docs/drift/assets/<file>.avif
```

Run each mock-data preview on its own; runs in one process share the project and interfere.

| File | Used on | Preview |
|---|---|---|
| `tutorial-01-workspace.avif` | `tutorials/01-first-edit.md` | EditorWorkspace |
| `tutorial-02-bin.avif` | `tutorials/02-source-lab-trimming.md` | SourceLabBinPanel |
| `tutorial-02-trim.avif` | `tutorials/02-source-lab-trimming.md` | SourceLabTrimPanel |
| `tutorial-02-process.avif` | `tutorials/02-source-lab-trimming.md` | SourceLabProcessPanel |
| `tutorial-02-output.avif` | `tutorials/02-source-lab-trimming.md` | SourceLabOutputPanel |
| `tutorial-03-subtitles.avif` | `tutorials/03-vertical-short-reel.md` | SubtitlesPanel |
| `tutorial-04-keyframes.avif` | `tutorials/04-speed-ramping-motion.md` | KeyframesPanel |
| `tutorial-05-fade-curve.avif` | `tutorials/05-audio-cleanup-mixing.md` | FadeCurveWindow |
| `tutorial-05-audio-mixer.avif` | `tutorials/05-audio-cleanup-mixing.md` | AudioMixerPanel |
| `tutorial-08-scopes.avif` | `tutorials/08-color-grading-scopes.md` | ScopesPanel |
| `tutorial-08-color.avif` | `tutorials/08-color-grading-scopes.md` | ColorPanel |
| `tutorial-08-looks.avif` | `tutorials/08-color-grading-scopes.md` | LooksPanel |

Regenerated from the same previews, replacing the older screenshots of the same name: `main-window`, `assets-media`, `properties-general`, `timeline`, `preview-toolbar`, `stickers-shapes`, `effects-browser`, `templates`, `transitions-browser`, `audio-properties`, `speed-fade`, `captions`, `keyframes`, `export-dialog`, `addons-extras`, `settings`, `shortcuts`. Mock footage is CC0 (see `tests/data/preview-media/README.md` in the VideoEd repo).

Not regenerated, so the old screenshots stay: `layout-chooser` (the chooser closes itself before the shot), `properties-transform`, `transitions`, `text-inspector`, `cutouts`, and `subject-cutout` (the preview has no decoded frame or the content came out empty).
