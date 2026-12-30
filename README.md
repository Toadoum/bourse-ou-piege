# Bourse ou piège

Paste a scholarship, PhD, internship or job offer. The page shows the deadline, the funding, the hidden conditions, the scam signs, and a message ready to share.

French interface. It reads offers in French and English.

**Web page:** https://toadoum.github.io/bourse-ou-piege/

## How it works

- Everything runs in the browser. The text of the offer is never sent anywhere.
- No server, no account, no build step.
- `engine.js` holds the rules, `ui.js` shows the result, `index.html` is the page.

## Run it

Open `index.html` in a browser. To run the tests: `node test/test.js`.

## Limits

- It finds known words and phrases. It can miss a scam or raise a false alert.
- It never says that an offer is safe. Always check the official site.
- It does not read images.
