# TOBEX Commodities: web app prototype

A high-fidelity, interactive prototype of the TOBEX Commodities web application. It's a single self-contained page that runs in any modern browser with no build step.

**All data, payments and rewards are illustrative.** Nothing connects to a backend, bank or payment provider.

## View it

- **GitHub Pages:** go to *Settings → Pages* in this repository. Set *Source* to "Deploy from a branch", choose `main` and `/ (root)`, then save. The site appears at `https://<your-user>.github.io/<repo-name>/` within a minute or two.
- **Locally:** open `index.html` in a browser.

## Prototype codes

| Where | Code |
|---|---|
| Sign in | Any valid email and a password of 8 or more characters |
| Email verification | `482913` |
| Transaction PIN | `123456` |
| Two-step verification setup | `123456` |

## What's inside

- `index.html`: the whole app (HTML, CSS and JavaScript, with product images and logo embedded).
- `manifest.webmanifest` and `icons/`: make the app installable ("Add to Home Screen") when served over HTTPS, for example from GitHub Pages.

Icons are from [Lucide](https://lucide.dev) v1.73.0 (ISC licence), embedded as inline SVG. three.js r128 (the Golden Egg and Gold Coin Rain scenes) loads from cdnjs, and fonts (IBM Plex Sans, IBM Plex Mono, Source Serif 4, Cinzel) load from Google Fonts.

## Figures and disclosures

Returns are shown as indicative annual rates (about 4 to 7% a year), accrued daily. Referral commissions are 1%, 0.5% and 0.25% across three levels. Product pages, checkout and sign-up carry risk disclosures. The footer contains placeholders for the legal entity name and licence number, to be completed before any real use.

## Project structure

| Path | Contents |
|---|---|
| `index.html` | The built app that GitHub Pages serves. Don't edit it directly. |
| `src/01-head.html`, `src/dark.css` | Page head, design tokens and all CSS (light theme; dark tokens in `dark.css`) |
| `src/00b-icons.js` | Lucide icon set used by the app |
| `src/02-core.js` | Helpers, sample data, state, UI components, forms, charts |
| `src/03-auth-dash.js` | Sign-in, registration, password reset, verification, dashboard |
| `src/04-products-wallet.js` | Products, checkout, My Products, wallet, recharge, withdrawal, transactions |
| `src/05-earn-team-rewards.js` | Earnings, team, rewards, Energy Points, VIP |
| `src/06-account.js` | Profile, bank accounts, security, notifications, help, settings |
| `src/07-games.js` | Golden Egg Smashing and Gold Coin Rain (three.js) |
| `src/08-boot.js` | Router, app shell, navigation, actions and event handling |
| `src/assets/` | Logos (light and dark), favicon, product images and game card stills |
| `brand/` | The original TOBEX logo files |
| `tools/build.js` | Rebuilds `index.html` from `src/` |
| `tools/render-products/` | three.js studio scene used to render the product images (run with Playwright) |

To make a change, edit the files in `src/`, run `node tools/build.js`, and commit `index.html` along with your edits.
