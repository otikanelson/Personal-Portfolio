# Nelson Otika's portfolio

A static site: plain HTML, CSS and JavaScript. Nothing to install.

**See it locally:** `npm start`, then open the address it prints.

## Where things are

| To change | Edit |
| --- | --- |
| The scrolling story, experience, tools | `index.html` |
| A project page, or a screenshot's title and description | `projects.mjs`, then run `npm run build` |
| A picture on a project page | replace the file in `images/projects`, then run `npm run build` |
| Site colours, light and dark | the top of `css/base.css` |
| The list of web and desktop projects | `other-work.html` |

## How it works

- `js/story.js` reads each `<section class="beat">` in `index.html` and blends the phone from one to the next as you scroll. A comment in `index.html` explains every attribute.
- `js/tools.js` draws the tools graph (GSAP ScrollTrigger).
- `js/vendor` holds Lenis (smooth scrolling) and GSAP.
- `projects/` is generated. Don't edit those files by hand.

## Put it online

Push to GitHub. Vercel serves the folder as it is, with the settings in `vercel.json`.
