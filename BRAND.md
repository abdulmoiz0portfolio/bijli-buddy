# Bijli Buddy — Brand Theme

**Name:** Bijli Buddy
**Tagline:** Bill samjho, bijli bachao.
**Promise:** Har ghar ko pata chale bill kyun barha, wajah kya hai, aur sab se zyada bachat kahan hai — simple Roman Urdu mein, bina fake data ke.

## Logo

- Mark: yellow lightning bolt in a deep-green rounded square (`assets/logo.svg`, also used as favicon).
- Clear space around the mark: at least the width of the bolt.
- Never stretch, recolor the bolt, or place the mark on a busy photo.

## Colors

| Token | Hex | Use |
|---|---|---|
| Primary green | `#067647` | Buttons, links, active nav, logo background |
| Deep green | `#054F31` | Headings on light, hover states |
| Warm off-white | `#FAF9F6` | Page background |
| Surface | `#FFFFFF` | Cards |
| Ink | `#12233F` | Main text |
| Muted | `#687892` | Secondary text |
| Bolt yellow | `#FFC400` | Logo bolt and tiny accents only |
| Danger red | `#D92D20` | Unusual-jump alerts only |
| Saving green tint | `#ECFDF3` | Saving/success backgrounds |
| Border | `#DBE4F2` | Hairline borders |

Rule: one primary color (green). Yellow is an accent, never a background. Red means danger, green tint means saving — never swap them.

## Typography

- Display/headings: a strong geometric sans (Plus Jakarta Sans / Sora), tight tracking.
- Body/UI: Inter or system sans, 15–16px, line-height 1.5.
- Numbers: tabular figures so units and rupees align.
- Urdu: Nastaliq-capable stack (`"Noto Nastaliq Urdu", serif`), RTL, line-height 1.9+.

## Components

- Cards: white, 16–20px radius, hairline border, soft shadow. Inner radius = outer radius − padding.
- Buttons: pill or 12px radius, green primary, minimum 44px touch height, press scale 0.97.
- Alerts: red tint for jump danger, green tint for saving, amber only for cost-per-unit warnings.
- Spacing: 8pt scale. Motion: 120–200ms ease-out; respect `prefers-reduced-motion`.

## Voice

Roman Urdu mixed with simple English, direct and friendly. No bakwas.

- Say: “Bill barh gaya hai. Wajah AC hai. Roz 2 ghante kam karo, takreeban itni bachat hogi.”
- Never: fake numbers, invented tariff claims, or English-only jargon for a ghar wala user.
- Estimates are always labelled “takreeban / estimate” with the formula available.

## Do / Don't

- Do show honest empty states: “Pehla bill add karo.”
- Do confirm Gemini-extracted values before saving; never store the bill photo.
- Don't show sample homes, sample bills, or placeholder numbers as if they were real.
- Don't hardcode API keys anywhere — Gemini runs through the backend proxy with the key in an environment variable.
