# Design System — fawwaz.sh (Daylight Section Edition)

Built on branch `redesign/impeccable` (`main` stays untouched at `abde0f3` for instant rollback). Direction: **Daylight Section** (`architecture-inhabitable-space-daylight-section`).

## Visual World & Sun Atmospheres
Four live time-of-day states driven by the interactive **Sun Dial** (`data-sun`, persisted in `localStorage` as `fawwaz-sun`):
- **07:00 Morning (default):** Limewash plaster `#F4F1EA`, charcoal poche `#141517`, golden morning beam `#E8B14A` at `-24deg`, shadow blue `#2D4F6C`.
- **12:00 Noon:** Bright wall `#F8F7F4`, steep overhead beam `#F0BE4F` at `-7deg`.
- **17:30 Dusk:** Warm apricot plaster `#EFE3D4`, deep espresso poche `#1A1512`, low amber beam `#E08A3C` at `-34deg`.
- **22:00 Night (dark mode):** Slate-indigo `#0E1218`, dark poche `#090C11`, moonlight & amber accents `#F0BC58`.

## Typography (Self-Hosted)
- **Display:** `Archivo` variable (`500–900`, tight `-0.038em` uppercase headlines).
- **Body:** `Public Sans` variable (`400–700`).
- **Specs / Elevations / IDs:** `JetBrains Mono` (`400–600`, `tabular-nums`).

## Signature Interactive Systems (Zero External Libraries)
- **Interactive 3-Floor Architectural Cross-Section** — Thick charcoal poche frame in the hero where hovering any floor (`FL 03`, `FL 02`, `FL 01`) sweeps the live diagonal golden sunbeam directly across that layer.
- **Full-Width Architectural Floor Stack** — Monumental horizontal project bands (`FL 03` n8n, `FL 02` VPS Lab, `FL 01` Jenkinsfile Generator, `GR 00` Infak Management System) with category filters, proof gallery cross-fade, detail modal, and fullscreen lightbox.
- **Live Topology Room** — Switchable SVG diagrams (`VPS 12-Container` & `n8n 26-Node`) with animated signal-flow pulses and clickable node inspector backed by `data.js`.
- **Physical 3D AWS CCP Card** — Pure CSS `preserve-3d` brushed slate-and-gold card with cursor-tracking foil sheen and click-to-flip revealing Validation ID `7ebc4ecc7d044e519d00e1e18565bc2b`.

## Key Files
- `index.html`, `daylight.css`, `daylight.js` — Active Daylight Section portfolio (`~130 KB` total, `~66 KB` JS).
- `data.js` — Single factual source of truth.
- `vps-lab.html`, `n8n-pipeline.html`, `styles.css` — Deep-dive case-study pages kept intact.

## Rollback
Switch back anytime via `git checkout main` (`abde0f3`).
