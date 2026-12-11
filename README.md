# CutWire Docs

Astro site for docs.cutwire.org (Prism + Drift).

```
pnpm dev       # dev server
pnpm build     # astro build + Pagefind index -> dist/
pnpm preview   # build and serve via wrangler
pnpm deploy    # build and deploy to Cloudflare
```

## Content
Docs live in `src/content/docs/<locale>/<product>/`. Sidebar order comes from `sidebar_position` front matter and `_category_.json` files.

## Adding a language
1. Add the code to `i18n.locales` in `astro.config.mjs`.
2. Add a UI string entry in `src/i18n/ui.ts`.
3. Add translated pages under `src/content/docs/<locale>/...`. Missing pages fall back to English with a notice.
