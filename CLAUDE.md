# Crumb Seal website

Static website for Crumb Seal, smart takeout packaging. Plain HTML, CSS and JavaScript: no framework,
no build step. Built as a design preview; this repo is where it gets reviewed, finished and published.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home (`/`). Welcome page (logo crunches, then the seal lands) → the bag travels to the house → lower sections: the seal up close, product showcase, contact, footer. |
| `fries.html` | Fry Box (`/fries`). Fries cup on a steel counter: the seal rips, the lid opens, the ketchup packet tears open into the dip dock. |
| `boxes.html` | Boxes & Bowls (`/boxes`; takeout box, salad bowl, carry carton). Kitchen pass with an order-ticket rail, one product per scroll. |
| `ride.html` + `ride.js` | The ride (`/ride`): Counter to door as its own page, reached from the home's "The ride" button and the footer (not in the top menu). Three tap-to-play stop-motion cards: Seal it (the bag folds, the seal drops, the stamp), Ride it (wheels turn, the street goes by, km tick up, "0 bites so far"), Rip 2 Eat (the tab peels, the sticker rips up the middle). No story screen. |
| `site.css` + `site.js` | Shared by every page, loaded last: fixed header, plain Packaging dropdown, product showcase, clean in-page links, welcome-once-per-visit flag. |
| `story.js` | Shared scroll and animation engine for `fries.html` and `boxes.html`. `index.html` has the same engine inline. |
| `p2/` | Product photos (cut out, transparent). `p2/bag.webp` (the Typical Bag) is also the bag in the home scene and the share image. `sticker-curl.webp` is the sticker close-up. |
| `fonts/` | Russo One + Inter, self-hosted. |
| `favicon.svg`, `og-image.png` | Icon (the bitten C from the logo) and the social share image. |

## How the motion works (keep these rules)

- **Stop-motion look:** everything animates at 12 frames per second (`FPS = 12`), with a stepped "pop" curve. Nothing moves on its own when the visitor is idle.
- **Locked story steps:** on each page's first screen, one scroll gesture = one step, never more. A full scroll can cover two half steps. After the last step, the next scroll releases the page and the lower sections scroll normally (native, fast). Scroll distances are the `POS` arrays.
- **Home steps:** 0 welcome · ½ logo crunch + seal · full scroll to home (with "First bite rights." and the house pin) · scroll 1: takeout line (tracking stretch, then the rest) · scroll 2: Rip 2 Eat, bag reaches the house, door opens, buttons.
- **Welcome page:** a click or tap anywhere (not on a link/button) makes the rip first, then the logo crunches,
  the seal lands, the logo flies up and the finished home plays in (same as clicking the logo).
- **Next button** (replaces the old step dots): on computers the Crumb Seal tile with a play triangle, right
  side a third down, on every story step. On touch screens a finger tap with no tile, bottom-center, on the
  welcome page only (it goes when the welcome page goes). Welcome → home; then one step per press;
  at the last step it scrolls on to the lower sections.
- The welcome page plays once per visit (`sessionStorage` `cs-visited`, set by reaching the home or opening any other page). After that, `/` opens the finished home.
- **Crumbs:** a few follow the cursor on the welcome page only. A click on the first screen makes the sticker-style rip with crumbs. Nothing like that below the first screen.
- **The rip shape:** two torn, toothed edges that open in the middle and run toward each other at the ends but never meet (no closed or rounded ends; a gap always shows). Same drawing in `index.html` and `story.js`.
- **Phones and touch:** one swipe = one full step; there are no half steps on touch (the welcome swipe plays the
  logo crunch and goes straight on to the home). A tap that isn't on a link, button or form field makes the rip;
  on the welcome page crumbs follow the finger. Swipes that start below the first screen scroll normally.
  Pulling down when there's no step to go back to is left to the browser (pull-to-refresh).
- **Header:** fixed on every page; transparent over the story, a solid blue bar once the page scrolls. Scene shapes
  (Fry Box yellow shape, Boxes lamps) are moved below the header on wide screens so the links stay readable.
- **Fry Box ketchup:** the packet hangs beside the cup at lid height, tilted 35° left; a tap tears the low corner
  and the ketchup pours down into the dip dock.
- **Addresses:** clean URLs (`/fries`, no `.html`, via `cleanUrls` in `vercel.json`; links are root-relative).
  In-page links scroll without adding `#section` to the address; a `/#section` arriving from another page is
  used, then removed from the address.
- **Phone layout** (`max-aspect-ratio: 9/10` or `max-width: 600px`, the `STACK` query in the JS): the copy sits
  on top and each scene's SVG `viewBox` is recomputed in `layout()` so the scene fills the rest of the screen,
  centered (home: road + house; Fry Box: cup + ketchup packet; Boxes & Bowls: ticket rail, then the products).
  On Fry Box the dip line takes over the first line's spot at the last step. Under 375px wide, Packaging becomes
  a square menu button.

## Before publishing: to do

1. ~~Contact form~~ done: `#contact` (on every page) posts to Formspree form `xgakqqjw`
   (`https://formspree.io/f/xgakqqjw`) with `fetch`, and shows the thank-you only when Formspree accepts it
   (otherwise an error under the button). Where the emails go is set in the Formspree dashboard, not here.
   `_gotcha` is Formspree's spam honeypot and `_subject` sets the email subject.
2. ~~Horizon Alumni seal preview script~~ done: `seal-embed.js` removed; the footer block loads the seal
   from horizonnavy.com by itself. Keep the Horizon Alumni block exactly as it is.
3. ~~Share image and addresses~~ done: favicon (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`),
   share image (`https://crumbseal.net/og-image.png`, 1200×630), page descriptions, `og:url` and
   `<link rel="canonical">` on every page (domain: `crumbseal.net`).
4. Review accessibility (keyboard: arrows/space step through the story; the ketchup packet is a focusable button). Phones are done; check on a real iPhone and Android once live.
5. Deploy as a static site (for example Vercel, the same as the Horizon Navy site: no build command, output directory `/`).
   Domain DNS is on Cloudflare: use the records Vercel shows, with the proxy off (DNS only). Live on Vercel; every push to `main` deploys.
   Clean URLs need a server that maps `/fries` to `fries.html` (Vercel does); opening the files directly from disk won't follow the links.

## Brand

Blue `#2350F0`, deep blue `#1B3FC4`, yellow `#FFD12E`, mint `#3ED6A0`, cream `#FFFDF6`, ink `#0E1E5C`.
Headings: Russo One. Body: Inter. Voice: smart, cheeky, confident, short lines. Talks to kitchens first.
