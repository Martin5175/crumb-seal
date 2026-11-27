# Crumb Seal website

Static website for Crumb Seal, smart takeout packaging. Plain HTML, CSS and JavaScript: no framework,
no build step. Built as a design preview; this repo is where it gets reviewed, finished and published.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home. Welcome page (logo crunches, then the seal lands) → the bag travels to the house → lower sections: the seal up close, Counter to door, product strip, contact, footer. |
| `fries.html` | Fry Box. Fries cup on a steel counter: the seal rips, the lid opens, the ketchup packet tears open into the dip dock. |
| `boxes.html` | Boxes & Bowls (takeout box, salad bowl, carry carton). Kitchen pass with an order-ticket rail, one product per scroll. |
| `story.js` | Shared scroll and animation engine for `fries.html` and `boxes.html`. `index.html` has the same engine inline. |
| `p2/` | Product photos (cut out, transparent); `thumb-*.webp` are the small menu icons. `bag-sealed.webp` is the bag in the home scene, `sticker-curl.webp` the sticker close-up. |
| `fonts/` | Russo One + Inter, self-hosted. |
| `favicon.svg`, `og-image.png` | Icon (the bitten C from the logo) and the social share image. |

## How the motion works (keep these rules)

- **Stop-motion look:** everything animates at 12 frames per second (`FPS = 12`), with a stepped "pop" curve. Nothing moves on its own when the visitor is idle.
- **Locked story steps:** on each page's first screen, one scroll gesture = one step, never more. A full scroll can cover two half steps. After the last step, the next scroll releases the page and the lower sections scroll normally (native, fast). Scroll distances are the `POS` arrays.
- **Home steps:** 0 welcome · ½ logo crunch + seal · full scroll to home (with "First bite rights." and the house pin) · scroll 1: takeout line (tracking stretch, then the rest) · scroll 2: Rip 2 Eat, bag reaches the house, door opens, buttons.
- The welcome page never comes back during a visit. Any link to `index.html#home` (or another `#section`) skips it and opens the finished home.
- **Crumbs:** a few follow the cursor on the welcome page only. A click on the first screen makes the sticker-style rip with crumbs. Nothing like that below the first screen.
- **Phones and touch:** one swipe = one full step; there are no half steps on touch (the welcome swipe plays the
  logo crunch and goes straight on to the home). A tap that isn't on a link, button or form field makes the rip;
  on the welcome page crumbs follow the finger. Swipes that start below the first screen scroll normally.
- **Phone layout** (`max-aspect-ratio: 9/10` or `max-width: 600px`, the `STACK` query in the JS): the copy sits
  on top and each scene's SVG `viewBox` is recomputed in `layout()` so the scene fills the rest of the screen,
  centered (home: road + house; Fry Box: cup + ketchup packet; Boxes & Bowls: ticket rail, then the products).
  On Fry Box the dip line takes over the first line's spot at the last step. Under 375px wide, Packaging becomes
  a square menu button.

## Before publishing: to do

1. **Contact form** (`#contact`, on every page) posts to Formspree with `fetch` and shows the thank-you only
   when Formspree accepts it (otherwise an error under the button). **Still needed:** replace
   `YOUR_FORM_ID` in the form's `action` in `index.html`, `fries.html` and `boxes.html` with the real
   Formspree form ID. `_gotcha` is Formspree's spam honeypot and `_subject` sets the email subject.
2. ~~Horizon Alumni seal preview script~~ done: `seal-embed.js` removed; the footer block loads the seal
   from horizonnavy.com by itself. Keep the Horizon Alumni block exactly as it is.
3. Favicon (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`), share image (`og-image.png`,
   1200×630) and page descriptions are in. **Still needed:** once the domain is live, make `og:image`
   an absolute URL (`https://<domain>/og-image.png`) and add `og:url` and `<link rel="canonical">`.
4. Review accessibility (keyboard: arrows/space step through the story; the ketchup packet is a focusable button). Phones are done; check on a real iPhone and Android once live.
5. Deploy as a static site (for example Vercel, the same as the Horizon Navy site: no build command, output directory `/`).
   Domain DNS is on Cloudflare: use the records Vercel shows, with the proxy off (DNS only).

## Brand

Blue `#2350F0`, deep blue `#1B3FC4`, yellow `#FFD12E`, mint `#3ED6A0`, cream `#FFFDF6`, ink `#0E1E5C`.
Headings: Russo One. Body: Inter. Voice: smart, cheeky, confident, short lines. Talks to kitchens first.
