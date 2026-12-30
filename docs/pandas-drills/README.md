# Pandas Pocket Drills

Offline daily drills for Python data analysis (pandas, Matplotlib, Seaborn, Polars), built to install on an iPhone home screen. A second **Study guide** deck covers the concepts around the code: statistics, machine-learning basics, credit risk, finance ratios, forecasting, SQL basics and Git.

Live at: https://bobfisher2008.github.io/Games/pandas-drills/

## Install on iPhone
Open the address in Safari → Share → Add to Home Screen. Open it once online; after that it works offline.

## Updating
1. Replace `index.html` (and bump `APP_VERSION` in it).
2. Bump `VERSION` in `sw.js` – without this, phones keep the old copy.
3. Push to `main`. Pages redeploys in 1–2 minutes; the app then shows "New version available – tap to update".

## Practice test
The home screen has a **Practice test**: 20 mixed questions, no hints or feedback until the end, then a score by topic and a review of misses. Missed questions return in the daily drills. Results (last 30) are saved with your progress.

Progress is stored only on the device (back it up from the app's "Back up / restore").

## Study guide deck
Tap **Study guide** at the top of the home screen to switch decks. It has 99 questions in 11 topics, taken from the data science study guide:

| Topic | Questions |
|---|---|
| Statistics basics | 9 |
| Regression (ISL 2–3) | 11 |
| Classification (ISL 4) | 10 |
| Validation & regularization (ISL 5–6) | 11 |
| Trees & ensembles (ISL 8) | 9 |
| Metrics for rare events | 9 |
| Credit-risk terms | 10 |
| Finance ratios | 8 |
| Time series & forecasting | 8 |
| SQL basics | 8 |
| Git & reporting | 6 |

The deck has its own daily session, topic drills and 20-question practice test. Test scores are kept per deck. Difficulty levels apply only to the Pandas & Python deck. Both decks share one streak and one backup.

To add questions, append to `GBANK` in `index.html` (same format as `BANK`: for `mc`, `o[0]` is the correct answer and is shuffled on screen). Use a new `g_` id, a topic key from `GTOPICS`, bump `APP_VERSION` and `VERSION` in `sw.js`, then push.
