# Sable Browser

A web browser that runs in a browser tab, styled like Sable. It's built on this repo's own copy of Ultraviolet (`src/`), so any change you make to Ultraviolet goes straight into your browser.

## What's in here

| Path | What it is |
| --- | --- |
| `public/` | The browser itself: page, styles (`css/style.css`) and logic (`js/app.js`) |
| `server/index.js` | The server: serves the page, your Ultraviolet build, and the encrypted Wisp connection |
| `src/` | Ultraviolet's source (your fork). `pnpm build` turns it into `dist/` |
| `render.yaml` | One-click setup for Render |

## Run it on your PC

```sh
pnpm install
pnpm build
pnpm start
```

Then open http://localhost:8080.

## Put it online (Render)

1. Push this repo to GitHub.
2. On Render: **New > Web Service**, pick this repo.
3. Build command: `corepack enable && pnpm install && pnpm build`
4. Start command: `pnpm start`

(Or use **New > Blueprint** and Render reads `render.yaml` for you.)

It has to be served over **https** (Render does this automatically), because the browser relies on a service worker.

## Customising

- Name, shortcuts and search engines: top of `public/js/app.js`
- Colours and themes: top of `public/css/style.css`
- Proxy settings (URL prefix, encoding): `public/uv/uv.config.js`

## Credits

Ultraviolet by Titanium Network, AGPL-3.0 (see `LICENSE`).
