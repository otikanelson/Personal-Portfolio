# Nelson Otika's portfolio

A static site: plain HTML, CSS and JavaScript. Nothing to install.

**See it locally:** `npm start`, then open the address it prints.

## Where things are

| To change | Edit |
| --- | --- |
| The scrolling story, experience, tools | `index.html` |
| A project page | `projects.mjs`, then run `npm run build` |
| Site colours, light and dark | the top of `css/base.css` |
| The list of web and desktop projects | `other-work.html` |

## How it works

- `js/story.js` reads each `<section class="beat">` in `index.html` and blends the phone from one to the next as you scroll. A comment in `index.html` explains every attribute.
- `js/peek.js` is the photo that leans in when the site loads (GSAP).
- `js/tools.js` draws the tools graph (GSAP ScrollTrigger).
- `js/vendor` holds Lenis (smooth scrolling) and GSAP.
- `projects/` is generated. Don't edit those files by hand.

## Put it online

Push to GitHub. Vercel serves the folder as it is, with the settings in `vercel.json`.
