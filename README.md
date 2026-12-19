# Base Camp to Summit — TNE CET138, Assignment 1

**Author:** Nischal · Full Stack Development (CET138), ISMT College / University of Sunderland

## Concept
The whole page is framed as a Himalayan ascent: the five required sections become five camps
(Lukla → Base Camp → Camp II → Camp III → Camp IV → Summit), each tagged with its real-world
elevation. A ridge-line rail on the left tracks your scroll position with a live altitude readout,
so the "sequence" framing is tied to something concrete rather than decorative 01/02/03 labels.

## How to view it
Open `index.html` in any browser with an internet connection (fonts, Bootstrap and the two photos
load from CDNs). No build step, no install.

## What's real vs. hand-built
- **Fonts:** Fraunces (display) and Inter (body/UI) from Google Fonts, JetBrains Mono used only for
  functional labels and code.
- **Photography:** two real, freely-licensed Unsplash photos (Daniel Leone's Annapurna sunrise;
  Marc Mueller's MacBook/code macro shot), credited in the footer per the Unsplash License.
- **CSS and JavaScript are hand-written** for everything except the Bootstrap-labelled section.

## Features
- Custom cursor (dot → ring on hover), eased with `requestAnimationFrame`
- Scroll progress bar + a ridge-rail altimeter synced to scroll position via `IntersectionObserver`
- A hand-drawn SVG ridge line that draws itself with a CSS `stroke-dashoffset` transition
- Magnetic buttons that nudge toward the cursor
- An infinite CSS marquee of the tech stack in the hero
- `prefers-reduced-motion` respected throughout

## Section-by-section grading map
1. **Overview — what is full stack development** (Lukla): plain-language explanation plus three
   expandable `<details>` camps (client/server/database), no JS required.
2. **HTML** (Base Camp): labelled semantic markup (`header`, `nav`, `article`, `figure`, `aside`,
   `time`, `mark`, `footer`) and a fully native-validated accessible form.
3. **CSS** (Camp II): custom-property theming, the self-drawing ridge-line SVG, and a pure-CSS
   checkbox-hack accordion.
4. **Bootstrap Framework** (Camp III): navbar, grid, cards, carousel, progress bar and modal, using
   Bootstrap 5 classes only.
5. **JavaScript** (Camp IV): the Summit Checklist — add/complete/filter/delete, `localStorage`
   persistence, event delegation, array methods, template literals.

## Submission
Zip `index.html`, `style.css`, `script.js` and this `README.md`, and submit on Canvas. Check Canvas
for the exact deadline and late-submission policy.

## Before you hand it in
- Swap in your surname in the header if you'd like your full name shown.
- If you want, replace the two stock photos with a screenshot of your own code or workspace —
  it's an easy drop-in, same `<img>` tags.
