/*
  Draws the lines of the tools graph. The icons are ordinary HTML lists; this file
  measures where they landed, connects them, and lets scrolling draw the lines in.
  On a wide screen the branches run left to right, on a phone top to bottom.
*/
(() => {
    const graph = document.getElementById('graph');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timeline;

    function draw() {
        graph.querySelector('svg')?.remove();
        timeline?.scrollTrigger?.kill();
        timeline?.kill();

        const box = graph.getBoundingClientRect();
        const down = innerWidth <= 760;
        const branches = [...graph.querySelectorAll('.branch')].map(ul => ({
            name: ul.classList[1],
            nodes: [...ul.querySelectorAll('.node')],
            dots: [...ul.querySelectorAll('.node')].map(n => {
                gsap.set(n, { clearProps: 'transform' });
                const r = n.getBoundingClientRect();
                return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
            }),
        }));

        const main = branches[0].dots[0];
        const end = down ? Math.max(...branches.flatMap(b => b.dots.map(d => d.y))) : box.width;
        const step = down ? 64 : branches[0].dots[1].x - main.x;

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const paths = branches.map(({ name, dots }, i) => {
            const a = dots[0], z = dots[dots.length - 1];
            let d;
            if (i === 0) d = down ? `M${a.x} ${a.y}V${end}` : `M${a.x} ${a.y}H${end}`;
            else if (down) { const y = a.y - step * 1.1; d = `M${main.x} ${y}C${main.x} ${a.y - 20} ${a.x} ${y + 20} ${a.x} ${a.y}V${z.y}`; }
            else { const x = a.x - step; d = `M${x} ${main.y}C${x + step * .6} ${main.y} ${x + step * .3} ${a.y} ${a.x} ${a.y}H${z.x}`; }
            const path = document.createElementNS(svg.namespaceURI, 'path');
            path.setAttribute('d', d);
            path.setAttribute('class', name);
            path.setAttribute('pathLength', 1);
            svg.append(path);
            return path;
        });
        graph.prepend(svg);
        if (calm) return;

        gsap.set(paths, { strokeDasharray: 1 });
        timeline = gsap.timeline({ scrollTrigger: { trigger: graph, start: 'top 85%', end: down ? 'bottom 75%' : 'top 25%', scrub: .6 } });
        paths.forEach((path, i) => {
            const at = i * .55, nodes = branches[i].nodes;
            timeline.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: 'none' }, at);
            timeline.from(nodes, { scale: 0, duration: .3, ease: 'back.out(2)', stagger: 1.5 / nodes.length }, at + (i ? .3 : 0));
        });
    }

    gsap.registerPlugin(ScrollTrigger);
    let width = 0, wait;
    addEventListener('resize', () => { // phones fire resize when the address bar hides; only width matters
        clearTimeout(wait);
        wait = setTimeout(() => { if (innerWidth !== width) { width = innerWidth; draw(); } }, 150);
    });
    document.fonts.ready.then(() => { width = innerWidth; draw(); });
})();
