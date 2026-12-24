# Bijli Buddy — Devpost Submission Draft

**Tagline:** Bill samjho, bijli bachao.

**Track:** Bijli Buddy — Energy Solutions
**Also entered for:** Best Use of the Google Gemini API

**Live demo:** https://bijli-buddy-mu.vercel.app/
**GitHub:** https://github.com/abdulmoiz0portfolio/bijli-buddy
**Design (Stitch):** https://stitch.google.com/projects/3055536491255483856
**Design (Figma):** https://www.figma.com/design/V2kh4MVm1P4XYRa0vVrPRd/Bijli-Buddy-%E2%80%94-CodeStorm-UI

## Inspiration

Karachi homes get an electricity bill every month but almost nobody can answer three simple questions: why did the bill jump, which appliance is responsible, and where is the biggest saving? Bijli Buddy answers all three in simple Roman Urdu, from the family's own bills — no fake data, no invented tariff.

## What it does

1. **Add a bill** — type month/units/cost, or upload a bill photo and Gemini reads month, units and amount. The user confirms the values before saving; the photo is never stored.
2. **Jump alert** — compares months and buildings, flags unusual unit jumps and Rs-per-unit rises separately.
3. **Wajah Finder** — estimates each appliance's monthly units, ranks likely culprits, and explains the diagnosis in Roman Urdu.
4. **Ghost Load Detector** — if estimated usage leaves a large unaccounted gap versus the bill, it flags possible hidden load with a safe step-by-step meter-check checklist.
5. **Daily Units Budget** — from a target monthly bill, shows allowed units per day versus the current average.
6. **What-If Simulator** — appliance hour sliders with live predicted units and bill change.
7. **Rs Target Plan** — ranked saving actions selected into a tickable checklist toward a rupee target.
8. **Urdu summary** — Gemini explains the bill in simple Urdu script; the app can read it aloud and share it on WhatsApp.
9. **Saylani Pilot view** — manager jump-alert list and CSV export of entered buildings/bills.

## How we built it

- Single-page web app (HTML/CSS/JavaScript), desktop sidebar + mobile bottom navigation, data in browser localStorage.
- Gemini API through a backend proxy (`api/gemini.js`, Vercel serverless): the API key lives only in a server environment variable, prompts are fixed server-side, inputs are validated, image size/type is capped, and requests are rate-limited per IP.
- Savings estimate: `kWh saved = watts × quantity × hours saved × 30 ÷ 1000`, priced at the latest bill's own Rs-per-unit. No official tariff is invented or claimed.
- UI designed in Google Stitch and Figma; brand theme in `BRAND.md`.

## Challenges

- Keeping the Gemini key out of public code while still letting judges test photo reading — solved with the backend proxy plus manual-entry fallback.
- Honest empty states: the app shows no sample homes or bills; every number comes from user-entered data.
- Explaining estimates without pretending they are exact — every saving is labelled an estimate with its formula.

## Accomplishments

- Full working flow: bill photo → Gemini extraction → confirm → jump alert → wajah → ghost-load check → target plan → Urdu summary.
- Unique features beyond a basic bill tracker: Daily Units Budget, Ghost Load Detector, What-If Simulator, Saylani Pilot export.
- Roman-Urdu-first UX for the actual ghar wala user, with Urdu-script summary, voice playback and WhatsApp sharing.

## What we learned

- Trust matters more than features: confirming Gemini-extracted values and never storing the bill photo made the flow demo-safe.
- A backend proxy is the only safe way to ship an AI key in a public hackathon repo.

## What's next

- Saylani pilot with 20 homes/buildings: monthly bill photo, jump alerts, wajah checks, tracked saving targets.
- Login + database so data survives across devices, and monthly reminders.
- Slab-aware budgeting once verified tariff data is available.

## Built with

JavaScript, HTML, CSS, Google Gemini API, Vercel, GitHub Pages, Google Stitch, Figma

---

## 60-second pitch script

"Karachi mein har ghar ko bill aata hai, lekin kisi ko nahi pata bill barha kyun, wajah kaun hai, aur sab se bari bachat kahan hai. Bijli Buddy ye teeno jawab deta hai — simple Roman Urdu mein, aapke apne bill se, bina fake data ke.

Bill ki photo do, Gemini month, units aur amount parh lega. App jump pakrega, Wajah Finder batayega sab se bara shak kaun sa appliance hai, aur Ghost Load Detector chhupa load bhi dhoondega. Phir Daily Budget aur What-If Simulator se aap apna Rs target plan bana sakte hain, aur poora bill Urdu mein sun bhi sakte hain.

Saylani pilot ke liye hum 20 gharon se shuru kar sakte hain: har mahina bill photo, jump alert, wajah check, aur tracked bachat. Bill samjho, bijli bachao."

## Demo order (2 minutes)

1. Dashboard empty state — "koi fake data nahi"
2. Add Bill: photo upload → Gemini values → confirm → save (add a second month to show the jump)
3. Dashboard red jump alert + Daily Units Budget
4. Wajah Finder culprit ranking + Ghost Load checklist
5. What-If Simulator sliders, bill changing live
6. Rs Target Plan checklist
7. Urdu Summary: listen + WhatsApp share
8. Compare: units-per-room league + Pilot CSV
