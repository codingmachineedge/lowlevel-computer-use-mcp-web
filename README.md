# lowlevel-computer-use-mcp — website

Companion website for **[codingmachineedge/lowlevel-computer-use-mcp](https://github.com/codingmachineedge/lowlevel-computer-use-mcp)**,
a low-level computer-use MCP server for **Windows, Linux and WSL** (mouse, keyboard,
windows, processes, shell, screenshots/recording, background targeting, off-screen
"headless" GUI desktops, ephemeral WSL boxes — **53 tools** total).

**Live site:** https://codingmachineedge.github.io/lowlevel-computer-use-mcp-web/

## Pages
- **Home** — overview + one-shot installer
- **Wiki** — every feature and all 53 tools, in depth
- **Docs** — exact parameters, workflows, platform gotchas
- **Install** — one-shot copy commands for Claude Code / Codex / OpenCode + a VM script
- **Terminal** — an in-browser **simulator**: type a real tool command, get a shape-accurate
  JSON response back. Nothing touches your machine (no server).
- **Videos** — animated explainers of background targeting and headless desktops

Everything is bilingual (English + Cantonese 粵); use the EN / 粵 / 雙 toggle in the nav.

## How it's built
These pages are [Claude Design](https://claude.ai/design) `.dc.html` prototypes rendered by
`support.js` — a small self-contained client-side React runtime (it loads React 18 and Babel
from the unpkg CDN, compiles the `<x-dc>` templates, and runs each page's `DCLogic` class).
The animated explainers are timeline scenes (`animations.jsx` + `*-scene.jsx`) compiled in the
browser. No build step; it's a fully static site.

## Run locally
Because the runtime `fetch()`es sibling pages, it must be served over HTTP — opening the files
directly with `file://` will not work. Any static server works, e.g.:

```sh
python -m http.server 8099
# then open http://localhost:8099/
```

## License
MIT — same as the server. ⚠ The server itself performs **real, unsandboxed** actions on the
host; run it in a VM. This site is just documentation and a no-op simulator.
