# Knot

The landing page for **Knot**, the assistant that runs across the Whisper family — Notes, Meet, Creator Studio, Recruiters, Teams and Whisper.

Part of [Whisper](https://www.mydailywhisper.com).

## Run it

It is plain HTML, CSS and JavaScript — no build step.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: hero, what Knot does, an interactive demo, the app tabs, trust, closing |
| `styles.css` | All styling. Whisper palette — cream `#f6f5f3`, ink `#242529`, terracotta `#c26735` — with Cormorant Garamond and Damion |
| `app.js` | Small interactions: scroll reveals, the ask-Knot demo, the app tabs. No tracking |

## Where the assets come from

The typefaces load from Google Fonts, and the mascot, wordmark and app icons load from Whisper's live sites (`mydailywhisper.com` and `workspace.mydailywhisper.com`). Nothing is bundled, so the repo stays small and the images stay in one place. If those asset paths move, update the URLs in `index.html`.

## Note on the demo

The "Ask it something" panel is illustrative — four scripted answers in `app.js`. It is not connected to anything and sends nothing.

## GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.

---

© 2026 Whisper. Made for what's next.
