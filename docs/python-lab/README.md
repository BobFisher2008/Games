# Python Data Practice Lab

Hands-on Python lessons for data analytics: 19 short lessons (Python basics, pandas, cleaning and merging, Matplotlib charts, a capstone report), each with an editor that runs real Python and checks your answer, plus a quiz, a 12-week roadmap and a playground.

Live at: https://bobfisher2008.github.io/Games/python-lab/

## Install on iPhone
1. Open the address in Safari → Share → Add to Home Screen.
2. Open the app from the home screen while online and tap **Save for offline** (downloads Python, pandas and Matplotlib, about 35 MB, once).
3. After that it works with no connection.

Python runs inside the page with Pyodide. The service worker keeps the Python files in a separate cache, so app updates don't download them again.

## Updating
1. Edit `index.html`.
2. Bump `VERSION` in `sw.js`. Without this, phones keep the old copy.
3. Push to `main`. Pages redeploys in 1–2 minutes; the app then shows "New version available. Tap to update".

Progress and your code are stored only on the device.
