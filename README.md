# Bourse ou piège (beta)

> Beta version: still being tested. Please report errors in the Issues tab.

Paste a scholarship, PhD, internship or job offer. The page shows the deadline, the funding, the hidden conditions, the scam signs, and a message ready to share.

French interface. It reads offers in French and English. By Sakayo Tech.

**Web page:** https://toadoum.github.io/bourse-ou-piege/

## How it works

1. **Rules** (`engine.js`) run in the browser. No server, no cost. Every alert quotes the sentence behind it.
2. **AI** (`ai.js` + `ai/`) is an optional second reading, only when the user asks for it.

3. **Images** (`ocr.js` + `ocr/`) are read in the browser with Tesseract. They are never sent. About 2 MB is downloaded the first time.

The AI can add an alert. It can never remove one. Each point it adds must quote a passage that is really in the text, or it is dropped. Phone numbers and e-mail names are masked before sending.

## Turn on the AI

The service runs on Cloudflare Workers AI. It needs a Cloudflare account, but no API key. On the free Workers plan it stops at the daily free limit instead of charging.

The Cloudflare project is linked to this repository: each push to `main` runs `npx wrangler deploy` with the `wrangler.jsonc` at the root. To check that the service is up, open `/etat` on its address.

Then put the address of the service in `config.js` (`AI_URL`) and push. While `AI_URL` is empty, the AI button is hidden.

Limits (6 readings per minute per connection, 40 in total) and the model are in `wrangler.jsonc`.

## Tests

```sh
node test/test.js         # rules
node test/run-corpus.js   # real offers and scams
node test/test-ai.mjs     # AI service and its checks
```

To measure the real AI, open `test/mesure.html` on the site. It sends one text every 11 seconds and uses the daily free quota.

When you change a script, also change `?v=` in `index.html`, so that browsers load the new files together.

`test/corpus.js` holds the offers. Scam messages are rewritten from cases reported by the press and fact-checkers. Add every missed scam there.

## Limits

- It can miss a scam or raise a false alert. It never says that an offer is safe.
- It reads screenshots and posters, but not handwriting. A crowded image gives messy text: crop it first.
- It does not check whether the offer exists on the official site.

© 2026 Sakayo Tech. All rights reserved. Social icons: Bootstrap Icons (MIT). Image reading: Tesseract.js (Apache-2.0). Fonts: Funnel Display and Funnel Sans (SIL OFL, see `fonts/LICENSE.txt`).
