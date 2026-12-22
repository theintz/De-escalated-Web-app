# Non-Escalator Relationship Menu

A static web app for two people to fill out a non-escalator relationship menu on their own and then compare their answers.

## How it works

1. Person A fills out the menu and rates items as **Must have**, **Like to have**, **Maybe** or **Off limits**. Any item can be skipped. A can add up to 10 custom items (60 characters each).
2. **Get my link** creates a link with A's answers. A sends it with **Share with your partner**, which opens the system share menu (or, where there is none, copies the message and link), or by copying the link.
3. Person B opens the link and goes straight to the form, which includes A's custom items. B can't add more, so both rate the same list. **Show results** reveals the comparison at any time.
4. The results page has B's link, so B can send their answers back. When A opens it, A goes straight to the results.

Results are grouped into tiers:

| Tier | Meaning |
|---|---|
| Match | Same answer |
| Close | Must have vs. like to have |
| Discuss | At least one "maybe" |
| Conflict | Must or like to have vs. off limits |
| Unanswered | At least one person skipped the item |

## Stateless by design

There is no backend. Everything lives in the link's fragment (`#…`), which browsers never send to the server:

- `#<answers>`: the fixed items' answers, packed as a base-5 number in Crockford base32, with a version prefix and two check characters. It's 40 characters, short enough to type as a code.
- `#<answers>.<custom>`: when there are custom items, their category, rating and text, base64url-encoded, with two check characters.

The check characters hold a value mod 1021, a prime. That catches every single-character typo and every swap of neighbouring characters; other damage gets through only about 1 time in 1,000. There is no error correction: a damaged code is rejected, not repaired. Version 1 codes, with a weaker one-character checksum, are still accepted.

Custom items are matched by category and text. Drafts and links are also kept in the browser's `localStorage` for convenience. Anyone who has a link can decode its answers; nothing is encrypted.

**Changing the menu:** answers are stored by position ("slot"). Never reorder or remove the plain-string items in `js/menu.js`. To add an item, write it as `{ text, slot }` with the next unused slot, anywhere in its category. Older links then show it as unanswered. The code has room for exactly 79 items, which the menu now uses. Adding an 80th item also needs a decoder change, or old codes will be rejected as the wrong length.

## Languages

The app is in English and German. It starts in English; the EN/DE switch in the header changes it, and the choice is remembered on the device. Each partner sees their own language: answers are stored as numbers, so comparing works across languages. Custom items are shown as typed.

- `js/i18n.js` holds the interface text for both languages and the German menu: categories, items, answers, result groups and code errors.
- German items are listed **by slot**, in slot order. When you add an item to `js/menu.js`, add its German text at the same slot. The tests check that every slot has a translation and that both languages have the same strings and placeholders.
- The German text uses "du" and the gender-neutral "Partnerperson" / "Partnerpersonen". The app name stays English ("Relationship De-Escalator") in both languages.

## Privacy

A "Privacy" link in the footer opens a dialog that explains the hosting (Cloudflare processes IP addresses to deliver the page), that answers live only in the link, and what the browser keeps in local storage. Its "Delete my data from this device" button clears every stored key (`rm.draft`, `rm.custom`, `rm.myCode`, `rm.partnerCode`, `rm.lang`).

The site loads nothing from other services. The fonts ([Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/), both under the SIL Open Font License, see `fonts/`) and the icons are served from the site itself.

## Development

No build step. Open `index.html` directly, or serve the folder:

```sh
npm start   # serves on http://localhost:8000
npm test    # unit tests for encoding and matching (Node 18+)
```

## Deployment

The app is hosted only on Cloudflare Workers, as a static site at `de-escalated.positiveinfinity.net` (see `wrangler.jsonc`). It is deployed by hand:

```sh
npx wrangler deploy
```

A build step copies the site files (`index.html`, `site.webmanifest`, `css/`, `js/`, `fonts/`, `icons/`) into `dist/`, which is what gets uploaded. The privacy dialog describes this Cloudflare hosting, so don't publish copies elsewhere without updating it.

GitHub only stores the code: there are no workflows. Run `npm test` before deploying.
