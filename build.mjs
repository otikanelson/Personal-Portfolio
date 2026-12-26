// Turns projects.mjs into the pages in /projects. Run it with: npm run build
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import projects from './projects.mjs';

const ps = list => list.map(t => `<p>${t}</p>`).join('\n                ');
const plain = name => name.replace(/\u00ad/g, '');

// Reads a picture's real size, so pages don't jump while images load.
// Also copes with a PNG or JPEG that was only renamed to .webp.
function size(file) {
    const b = readFileSync(`images/${file}`), kind = b.toString('latin1', 12, 16);
    if (kind === 'IHDR') return [b.readUInt32BE(16), b.readUInt32BE(20)];
    if (b[0] === 0xff) {
        let i = 2;
        while (![0xc0, 0xc1, 0xc2].includes(b[i + 1])) i += 2 + b.readUInt16BE(i + 2);
        return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
    if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
// The ?v= part changes whenever a picture changes, so visitors never see an old copy
const version = file => createHash('sha1').update(readFileSync(`images/${file}`)).digest('hex').slice(0, 8);
function img(file, alt, extra = 'loading="lazy"') {
    const [w, h] = size(file);
    return `<img src="../images/${file}?v=${version(file)}" width="${w}" height="${h}" ${extra} alt="${alt}">`;
}

// The pictures: phone screens, before-and-after pairs, and wide screenshots
const phone = (file, alt) => `<div class="device">${img(file, alt)}</div>`;
const words = (title, text) => `<figcaption><h3>${title}</h3><p>${text}</p></figcaption>`;
const trim = ratio => `loading="lazy" style="aspect-ratio:${ratio};object-fit:cover;object-position:top"`;
const lines = list => list.join('\n                ');

const screen = ([file, title, text]) => `<figure>${phone(file, `Screenshot: ${title}`)}${words(title, text)}</figure>`;
const wide = ([file, title, text, ratio]) => `<figure>${img(file, `Screenshot: ${title}`, ratio && trim(ratio))}${words(title, text)}</figure>`;
const pair = ([before, after, title, text]) => `<figure>${words(title, text)}<div class="pair"><div><b>Before</b>${phone(before, `${title}, before`)}</div><div><b>After</b>${phone(after, `${title}, after`)}</div></div></figure>`;

const group = (title, kind, list, draw) => `<section class="shots">
            <h2>${title}</h2>
            <div class="${kind}">
                ${lines(list.map(draw))}
            </div>
        </section>`;

function page(p, next) {
    const { bg, ink, accent, on } = p.theme;
    const links = p.links.map(([label, url], i) => `<a${i ? '' : ' class="main"'} href="${url}">${label}</a>`).join(' ');
    const name = plain(p.name);
    const shots = [
        p.pairs && group('Before and after', 'pairs', p.pairs, pair),
        p.screens && group(p.pairs ? 'Other screens' : 'Inside the app', 'tour', p.screens, screen),
        p.wides && group(p.wideTitle, 'wides', p.wides, wide),
    ].filter(Boolean).join('\n\n        ');
    const hero = img(p.hero, `${name} main screen`, p.phone ? '' : 'class="wide-shot"');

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
        <nav aria-label="Main"><a href="${p.phone || p.heroPhone ? '../index.html#pick">All apps' : '../other-work.html">Other work'}</a></nav>
    </header>

    <main>
        <div class="head${p.phone ? '' : ' wide'}">
            <div>
                <h1>${p.name}</h1>
                <p>${p.line}</p>
                ${links && `<p class="links">${links}</p>`}
            </div>
            ${p.phone ? `<div class="device">${hero}</div>` : p.heroPhone ? `<div class="both">${hero}<div class="device">${img(p.heroPhone, `${name} on a phone`, '')}</div></div>` : hero}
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

        ${shots}
    </main>

    <a class="next" href="${next.slug}.html" style="background:${next.theme.bg};color:${next.theme.ink}"><span>Next project</span><b>${next.name}</b></a>

    <footer class="foot">
        <p>Hiring a mobile developer?</p>
        <p class="foot-email"><a href="mailto:otikanelson29@gmail.com">otikanelson29@gmail.com</a></p>
        <div>
            <p>Nelson Otika, Lagos, Nigeria</p>
            <nav aria-label="Footer"><a href="../index.html#pick">Mobile apps</a> <a href="../other-work.html">Other work</a> <a href="https://www.linkedin.com/in/otika-somtochukwu-0318622b2/">LinkedIn</a> <a href="https://github.com/otikanelson">GitHub</a> <a href="https://drive.google.com/drive/folders/1_PRJsUyyVbCnhK2Y_D75CgdQ4Yf0Y7KM">Résumé</a> <a href="https://behance.net/somtootika">Behance</a></nav>
        </div>
    </footer>

    <script src="../js/vendor/lenis.min.js" defer></script>
    <script src="../js/page.js" defer></script>
</body>
</html>
`;
}

mkdirSync('projects', { recursive: true });
projects.forEach((p, i) => writeFileSync(`projects/${p.slug}.html`, page(p, projects[(i + 1) % projects.length])));
console.log(`Built ${projects.length} project pages`);
