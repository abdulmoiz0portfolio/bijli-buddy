# Bijli Buddy — Brand Theme

**Name:** Bijli Buddy
**Tagline:** Bill samjho, bijli bachao.
**Promise:** Har ghar ko pata chale bill kyun barha, wajah kya hai, aur sab se zyada bachat kahan hai — simple Roman Urdu mein, bina fake data ke.

## Logo

- Mark: coral lightning bolt inside a house outline on a forest rounded square (`assets/logo.svg`, also used as favicon).
- Clear space around the mark: at least the width of the bolt.
- Never stretch, recolor the bolt, or place the mark on a busy photo.

## Colors

| Token | Hex | Use |
|---|---|---|
| Forest primary | `#14532D` | Buttons, links, active nav, logo background |
| Sage accent | `#A1BE95` | Saving tints, progress, chart bars |
| Warm stone | `#F6F7F4` | Page background |
| Surface | `#FFFFFF` | Cards |
| Ink | `#1C1917` | Main text |
| Muted | warm gray from ink | Secondary text |
| Coral accent | `#F98866` | Logo bolt and jump highlights |
| Danger | dark coral + icon/label | Unusual-jump alerts only |
| Saving tint | sage at low opacity | Saving/success backgrounds |
| Border | warm hairline | Card borders |

Rule: forest is the one primary color. Coral means jump/danger highlight, sage means saving — never swap them, and never rely on color alone.

## Typography

- Display/headings: a strong geometric sans (Plus Jakarta Sans / Sora), tight tracking.
- Body/UI: Inter or system sans, 15–16px, line-height 1.5.
- Numbers: tabular figures so units and rupees align.
- Urdu: Nastaliq-capable stack (`"Noto Nastaliq Urdu", serif`), RTL, line-height 1.9+.

## Components

- Cards: white, max 12px radius, hairline border, soft shadow. No big circle/pill corners.
- Buttons: 10px radius (not pill), forest primary, minimum 44px touch height, press scale 0.97.
- Alerts: coral tint + icon/label for jump danger, sage tint for saving.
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
