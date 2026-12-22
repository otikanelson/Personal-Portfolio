// Turns projects.mjs into the pages in /projects. Run it with: npm run build
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import projects from './projects.mjs';

const ps = list => list.map(t => `<p>${t}</p>`).join('\n                ');
const plain = name => name.replace(/\u00ad/g, '');

// Reads a .webp file's real size, so pages don't jump while images load
function size(file) {
    const b = readFileSync(`images/${file}`), kind = b.toString('latin1', 12, 16);
    if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
function img(file, alt, extra = 'loading="lazy"') {
    const [w, h] = size(file);
    return `<img src="../images/${file}" width="${w}" height="${h}" ${extra} alt="${alt}">`;
}
const figure = ([file, caption]) => `<figure>${img(file, '')}<figcaption>${caption}</figcaption></figure>`;

function page(p, next) {
    const { bg, ink, accent, on } = p.theme;
    const links = p.links.map(([label, url], i) => `<a${i ? '' : ' class="main"'} href="${url}">${label}</a>`).join(' ');
    const name = plain(p.name);
    const shots = [
        p.pairs && `<h2>Before and after</h2>\n            <div class="pairs">${p.pairs.map(([a, b, c]) => `<figure><div class="pair">${img(a, 'Before')}${img(b, 'After')}</div><figcaption>${c}</figcaption></figure>`).join('')}</div>`,
        p.screens && `<h2>${p.pairs ? 'Other screens' : 'Inside the app'}</h2>\n            <div class="reel" tabindex="0" role="group" aria-label="Screenshots, scroll sideways">${p.screens.map(figure).join('')}</div>`,
        p.wides && `${p.screens ? '' : '<h2>A closer look</h2>'}\n            <div class="stack">${p.wides.map(figure).join('')}</div>`,
    ].filter(Boolean).join('\n            ');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${name} by Nelson Otika</title>
    <meta name="claude:search" content="The story of ${name}, one project in a developer's portfolio: where it came from, the idea behind it, what the developer did, screenshots and links.">
    <meta name="description" content="${p.line}">
    <meta property="og:title" content="${name} by Nelson Otika">
    <meta property="og:description" content="${p.line}">
    <meta property="og:image" content="https://nelsonotika.vercel.app/images/apps/share.jpg">
    <link rel="icon" type="image/png" href="../images/logo.png">
    <link rel="stylesheet" href="../css/base.css">
    <link rel="stylesheet" href="../css/project.css">
</head>
<body style="--bg:${bg};--ink:${ink};--accent:${accent};--on:${on}">
    <header class="bar">
        <a href="../index.html">Nelson Otika</a>
        <nav aria-label="Main"><a href="${p.phone ? '../index.html#pick">All apps' : '../other-work.html">Other work'}</a></nav>
    </header>

    <main>
        <div class="head${p.phone ? '' : ' wide'}">
            <div>
                <h1>${p.name}</h1>
                <p>${p.line}</p>
                ${links && `<p class="links">${links}</p>`}
            </div>
            ${p.phone ? `<div class="device">${img(p.hero, `${name} main screen`, '')}</div>` : img(p.hero, `${name} main screen`, 'class="wide-shot"')}
        </div>

        <div class="story">
            <section>
                <h2>Where it came from</h2>
                ${ps(p.history)}
            </section>
            <section>
                <h2>The idea</h2>
                ${ps(p.idea)}
            </section>
            <section>
                <h2>What I did</h2>
                ${ps(p.role)}
            </section>
        </div>

        <section class="shots">
            ${shots}
        </section>
    </main>

    <a class="next" href="${next.slug}.html" style="background:${next.theme.bg};color:${next.theme.ink}"><span>Next project</span><b>${next.name}</b></a>

    <script src="../js/vendor/lenis.min.js" defer></script>
    <script src="../js/page.js" defer></script>
</body>
</html>
`;
}

mkdirSync('projects', { recursive: true });
projects.forEach((p, i) => writeFileSync(`projects/${p.slug}.html`, page(p, projects[(i + 1) % projects.length])));
console.log(`Built ${projects.length} project pages`);
