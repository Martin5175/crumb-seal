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
| `p2/` | Product photos (cut out, transparent). `bag-sealed.webp` is the bag in the home scene, `sticker-curl.webp` the sticker close-up. |
| `fonts/` | Russo One + Inter, self-hosted. |

## How the motion works (keep these rules)

- **Stop-motion look:** everything animates at 12 frames per second (`FPS = 12`), with a stepped "pop" curve. Nothing moves on its own when the visitor is idle.
- **Locked story steps:** on each page's first screen, one scroll gesture = one step, never more. A full scroll can cover two half steps. After the last step, the next scroll releases the page and the lower sections scroll normally (native, fast). Scroll distances are the `POS` arrays.
- **Home steps:** 0 welcome · ½ logo crunch + seal · full scroll to home (with "First bite rights." and the house pin) · scroll 1: takeout line (tracking stretch, then the rest) · scroll 2: Rip 2 Eat, bag reaches the house, door opens, buttons.
- The welcome page never comes back during a visit. Any link to `index.html#home` (or another `#section`) skips it and opens the finished home.
- **Crumbs:** a few follow the cursor on the welcome page only. A click on the first screen makes the sticker-style rip with crumbs. Nothing like that below the first screen.

## Before publishing: to do

1. **Contact form** (`#contact`, on every page) only shows a thank-you; it sends nothing. Connect it to a real form endpoint or email service, and remove the "Preview: this form doesn't send anything yet." note.
2. **Horizon Alumni seal** (footer): keep the Horizon Alumni block exactly as it is. Delete the extra preview-only line under it (`<script async src="seal-embed.js"></script>` and its comment), and delete `seal-embed.js`. On the real site the block loads the seal from horizonnavy.com by itself.
3. Add favicon, social share image, page descriptions (meta tags).
4. Review accessibility (keyboard: arrows/space step through the story; the ketchup packet is a focusable button) and test on phones (touch swipes step the story).
5. Deploy as a static site (for example Vercel, the same as the Horizon Navy site: no build command, output directory `/`).

## Brand

Blue `#2350F0`, deep blue `#1B3FC4`, yellow `#FFD12E`, mint `#3ED6A0`, cream `#FFFDF6`, ink `#0E1E5C`.
Headings: Russo One. Body: Inter. Voice: smart, cheeky, confident, short lines. Talks to kitchens first.
