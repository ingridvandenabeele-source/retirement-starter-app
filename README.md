# Retirement Starter – Extra Income Planner V4.0

An English-language educational accumulation calculator for Retirement Investing Europe (Step 2). The original V3 defaults and core functionality are retained. The interface uses the navy/gold brand palette with responsive layout and light/dark mode.

## Run and deploy

Requires Node.js 18+ for the optional build/test scripts; no packages, API keys or CDN dependencies are needed.

- `npm test` — financial model tests.
- `npm run dev` — local web server on port 3000.
- `npm run build` — produces `dist/`.
- `npm run preview` — serves `dist/` locally.
- Netlify: use the included `netlify.toml` (`npm run build`, publish `dist`). For manual deploy, upload the contents of `dist/` or the separate production ZIP after extraction. Keep the existing hosting site and public URL. For a Git-based deployment, back up/tag V3 first, replace the old project files (including obsolete React/Vite files), deploy a preview and check the existing WordPress link before promoting it to production. No Gemini key is needed.

V4 uses native HTML/CSS/JavaScript modules and SVG rather than React/Recharts/Tailwind. The V3 dependencies could not be installed in the review environment, so this dependency-free implementation was chosen to permit local testing and simpler hosting. This is a replacement source package, not an incremental patch to V3. It does not change WordPress, MailerLite or any existing public URLs.

## Changes

- Exact currency set from the prior Withdrawal Calculator discussion: EUR (default), GBP, CHF, SEK, DKK, NOK, PLN. Currency is denomination only: amounts do not convert, and no exchange-rate data is fetched.
- End-of-month fixed nominal contributions with effective monthly compounding; annual snapshots for chart and table.
- Monthly/annual income toggle (annual target remains the internal model input), future monthly and annual results.
- Optional editable lower/base/higher constant-return scenarios; initial lower and higher returns are base ±2 percentage points, bounded by the supported range.
- Zero income target displays an undefined ratio as Not applicable, not zero years.
- Validation suppresses results for invalid inputs. Ages must be whole years between 18 and 100; retirement age can equal but cannot precede current age. Annual return range −99% to 30%, inflation −10% to 30%, buffer 0–100%. Amounts must be non-negative and are bounded to avoid unreasonable numerical values (capital 1 trillion, monthly contributions 1 billion, annual income 10 billion units). These are input limits, not recommended assumptions.
- Reset, accessible chart year selector and annual table, dark/light mode; no financial data is sent or saved by the calculator. System fonts replace external fonts.
- Clear explanation of assumptions, limitations, and a link to the separate Withdrawal Calculator. No Pro upsell.

## Methodology

Effective monthly return = (1 + annual return)^(1/12) − 1. Each month, the opening balance grows by this rate and the fixed contribution is added at month end. Real balance = nominal balance / (1 + annual inflation)^years. Target annual income at retirement = desired annual income today × (1 + buffer) × (1 + annual inflation)^years. Capital-to-income ratio = nominal final balance / target annual income at retirement (undefined for zero target).

The tool models accumulation up to retirement, not a retirement withdrawal plan, safe withdrawal rate, minimum capital requirement, probability of success or country-specific tax/pension calculation. Enter net-of-fee assumptions if appropriate; taxes and fees are not calculated automatically. The three scenarios are illustrative constant-return assumptions, not volatility simulations.

## Verification and release checklist

14 model tests passed under Node 22.16.0. Static build succeeded. Chromium UI tests passed on an inline bundle made from the exact built HTML/CSS/JS (localhost navigation was blocked by the test environment). Verified default output, currency switching, income period toggle, zero income, invalid ages, zero horizon, negative returns, scenario validation, reset, theme, chart selector, mobile layout at 390 px, no JS errors and no external network requests during the test. Actual hosted deployment, WordPress integration, email flow, cross-browser testing and existing video figures have not been verified. In particular, historical video examples with monthly contributions may differ from V4.
V4.0 ready for staging deployment and online validation.
