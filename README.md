# Bijli Buddy

**Bill samjho, bijli bachao.**

Bijli Buddy is a CodeStorm Karachi (Saylani IT / SMIT) hackathon prototype that helps Karachi homes and buildings cut electricity costs. It starts empty — no sample or fake data. Every number on screen is computed only from bills and appliances the user enters.

## What it does

1. **Add a bill** — enter month, units and total cost manually, or upload a bill photo and let Gemini read the month, units and amount. Extracted values are shown for confirmation before saving. The photo itself is not stored.
2. **Spot unusual jumps** — the dashboard flags when units rise 20% or more versus the previous month or 3-month average, and separately flags when cost per unit rises while units stay similar.
3. **Compare buildings and months** — units, cost, Rs/unit and a fair units-per-room league across buildings.
4. **Wajah Finder** — estimates each appliance's monthly units, shows the unaccounted gap versus the bill, and ranks likely culprits with a Roman-Urdu diagnosis.
5. **Rs Target Plan** — set a monthly saving target (for example Rs 5,000); the app selects ranked saving actions into a tickable checklist with progress.
6. **Urdu summary** — explains the bill in simple Urdu, can read it aloud, and can share a summary on WhatsApp.
7. **Daily Units Budget** — from a target monthly bill, shows allowed units per day versus current average and how many units/day to cut.
8. **Ghost Load Detector** — if estimated appliance usage leaves a large unaccounted gap versus the bill, flags possible hidden load with a safe step-by-step meter-check checklist.
9. **What-If Simulator** — appliance hour sliders with live predicted units and bill change.
10. **Saylani Pilot export** — manager jump-alert list and CSV download of entered buildings/bills for a pilot.

Savings are estimates: `kWh saved = watts × quantity × hours saved × 30 ÷ 1000`, priced at the latest bill's own cost per unit. No official tariff is assumed.

## Run it

Open `index.html` in any modern browser. No build step and no backend; data is saved in the browser's localStorage.

Gemini bill-photo reading and Gemini Urdu explanations go through the backend proxy in `api/gemini.js` (a Vercel serverless function). The Gemini API key lives only in the server's `GEMINI_API_KEY` environment variable — it is never in browser code or this repository. The proxy uses fixed server-side prompts, validates inputs, caps image size/type, and rate-limits per IP so it cannot be abused as a free Gemini relay. See `.env.example`.

On a static host without the backend (for example GitHub Pages), the app falls back to an optional user-entered key kept only in the browser session, and manual bill entry plus the built-in Urdu summary always work.

## Design

UI direction: **Climate / Health / Impact (Soft Light)** — warm stone `#F6F7F4` background, forest `#14532D` primary, sage `#A1BE95` saving/progress accents, coral `#F98866` bolt and jump highlights, text `#1C1917`, white cards, small corner radius (cards 12px, buttons 10px). Desktop has a sidebar with a dedicated layout per page (Dashboard, Add Bill, Compare, Wajah Finder, Target Plan, Urdu Summary); mobile uses a top bar and bottom navigation.

Figma design: https://www.figma.com/design/V2kh4MVm1P4XYRa0vVrPRd/Bijli-Buddy-%E2%80%94-CodeStorm-UI

## Pilot idea

Start with 20 homes/buildings: a bill photo every month, an alert when usage jumps, a wajah check, and a tracked saving target.
