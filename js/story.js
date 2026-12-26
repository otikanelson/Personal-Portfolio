/*
  The scroll engine for the home page.

  Idea: every .beat in index.html describes how the phone and page should look.
  Between two beats there is one screen-height of scrolling. During it, t goes
  from 0 to 1, and we blend everything from the first beat's look to the second's.
  Scroll position is the only input, so scrolling back up plays it in reverse.
*/
(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = matchMedia('(max-width: 760px)');
    const root = document.documentElement;
    const show = document.querySelector('.show');
    const phone = document.getElementById('phone');
    const halo = document.getElementById('halo');
    const bar = document.getElementById('progress');
    const play = document.getElementById('play');

    // ── 1. Read the beats out of the HTML ───────────────────────────
    const screens = {};
    document.querySelectorAll('.screen').forEach(el => { screens[el.dataset.name] = el; });

    const beats = [...document.querySelectorAll('.beat')].map(el => ({
        el,
        copy: el.querySelector('.copy'),
        screen: screens[el.dataset.screen],
        enter: el.dataset.enter || 'push',
        bgName: el.dataset.bg,       // turned into a colour in readColours()
        tint: hexToRgb(el.dataset.tint),
        halo: Number(el.dataset.halo ?? 1), // size of the circle
        pose: el.dataset.pose.split(' ').map(Number), // x, turn, tilt, lean, scale
    }));

    // Page colours come from css/base.css, so light and dark both work
    const DARK_PAGES = ['bold', 'night']; // these always need white text
    function readColours() {
        const css = getComputedStyle(root);
        beats.forEach(b => {
            b.bg = hexToRgb(css.getPropertyValue('--' + b.bgName).trim());
            b.ink = DARK_PAGES.includes(b.bgName) ? '#ffffff' : css.getPropertyValue('--text').trim();
        });
    }

    // ── 2. Small maths helpers ──────────────────────────────────────
    function hexToRgb(hex) { return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); }
    const clamp = n => Math.min(1, Math.max(0, n));
    const mix = (a, b, t) => a + (b - a) * t;
    const ease = t => t * t * (3 - 2 * t); // slow start, slow finish

    // ── 3. How a new screen arrives, copied from how real phones move ─
    const enters = {
        // next page in the same app: slides over from the right
        push(from, to, t) {
            from.style.transform = `translateX(${-30 * t}%)`;
            to.style.transform = `translateX(${100 * (1 - t)}%)`;
        },
        // lock screen lifts away
        unlock(from, to, t) {
            from.style.zIndex = 2;
            from.style.transform = `translateY(${-100 * t}%)`;
            to.style.transform = `scale(${mix(.86, 1, t)})`;
        },
        // app grows out of its icon, top left on the home screen
        open(from, to, t) {
            to.style.transformOrigin = '19% 19%';
            to.style.transform = `scale(${mix(.2, 1, t)})`;
            to.style.borderRadius = `${mix(30, 0, t)}%`;
            to.style.opacity = clamp(t * 5);
        },
        // and back into its icon: BizzBridge, bottom left on the home screen
        close(from, to, t) {
            from.style.zIndex = 2;
            from.style.transformOrigin = '19% 53%';
            from.style.transform = `scale(${mix(1, .2, t)})`;
            from.style.borderRadius = `${mix(0, 30, t)}%`;
            from.style.opacity = clamp((1 - t) * 5);
        },
        // app switcher: both shrink into cards and slide along
        switch(from, to, t) {
            const s = 1 - .22 * Math.sin(Math.PI * t);
            from.style.transform = `translateX(${-108 * t}%) scale(${s})`;
            to.style.transform = `translateX(${108 * (1 - t)}%) scale(${s})`;
            from.style.borderRadius = to.style.borderRadius = `${20 * Math.sin(Math.PI * t)}px`;
        },
    };

    // ── 4. Draw one frame for a given scroll position ───────────────
    let tops = [], vh = 0, lastY = -1;

    function measure() {
        vh = innerHeight;
        tops = beats.map(b => b.el.offsetTop);
        lastY = -1; // force a redraw
    }

    function draw(y) {
        // Which beat are we in, and how far into the change to the next one?
        let i = 0;
        while (i < beats.length - 1 && y >= tops[i + 1]) i++;
        const a = beats[i], b = beats[i + 1] || a;
        const raw = b === a ? 0 : clamp((y - (tops[i + 1] - vh)) / vh);
        const t = calm ? Math.round(raw) : ease(raw);

        // Page colour. Text flips halfway so it always has contrast.
        // It changes quickly in the middle so two colours never sit half-mixed for long.
        const tint = ease(clamp((raw - .35) / .3));
        const blend = (from, to) => `rgb(${from.map((c, k) => Math.round(mix(c, to[k], tint)))})`;
        root.style.setProperty('--bg', blend(a.bg, b.bg));
        root.style.setProperty('--tint', blend(a.tint, b.tint));
        root.style.setProperty('--ink', t < .5 ? a.ink : b.ink);

        // Phone position. A little extra turn while you read keeps it alive.
        const hold = b === a ? 0 : clamp((y - tops[i]) / Math.max(1, tops[i + 1] - vh - tops[i]));
        const drift = calm ? 0 : (t > 0 ? mix(4, -4, t) : mix(-4, 4, hold));
        let [x, turn, tilt, lean, scale] = a.pose.map((v, k) => mix(v, b.pose[k], t));
        if (small.matches) { x = 0; scale = 1; }
        phone.style.transform =
            `translateX(${x}vw) rotateX(${tilt}deg) rotateY(${turn + drift}deg) rotateZ(${lean}deg) scale(${scale})`;

        // The circle follows a little behind and dips in size as it changes colour
        halo.style.transform = `translateX(${x * .9}vw) scale(${mix(a.halo, b.halo, t) * (1 - .35 * Math.sin(Math.PI * t))})`;

        // Phone screen
        Object.values(screens).forEach(s => { s.style.cssText = ''; s.style.visibility = 'hidden'; });
        a.screen.style.visibility = 'visible';
        if (b.screen !== a.screen && t > 0) {
            b.screen.style.visibility = 'visible';
            b.screen.style.zIndex = 1;
            enters[b.enter](a.screen, b.screen, t);
        }

        // Words fade out before the next ones fade in
        beats.forEach((beat, k) => {
            beat.copy.style.pointerEvents = Math.abs(k - i) > 1 ? 'none' : '';
            beat.copy.style.opacity = k === i ? clamp(1 - raw * 2.4) : k === i + 1 ? clamp(raw * 2.4 - 1.4) : 0;
        });
    }

    // ── 5. Smooth scrolling (Lenis) ─────────────────────────────────
    const lenis = !calm && window.Lenis ? new Lenis({ lerp: .09, anchors: true }) : null;

    function frame(time) {
        if (lenis) lenis.raf(time);
        const y = scrollY - show.offsetTop;
        if (y !== lastY) {
            lastY = y;
            draw(y);
            const end = show.offsetTop + show.offsetHeight;
            root.classList.toggle('over', scrollY > end - vh * .7);
            root.classList.toggle('solid', scrollY > end - 70);
            bar.style.transform = `scaleX(${clamp(scrollY / (root.scrollHeight - vh))})`;
        }
        requestAnimationFrame(frame);
    }

    // ── 6. "Play it for me": scrolls the show at a steady pace ──────
    const TOUR_SECONDS = 66;
    let playing = false;

    function setPlaying(on) {
        playing = on;
        play.textContent = on ? 'Pause' : 'Play it for me';
    }
    function stop() {
        if (!playing) return;
        setPlaying(false);
        lenis.scrollTo(scrollY, { immediate: true });
    }
    if (lenis) {
        play.hidden = false;
        play.addEventListener('click', () => {
            if (playing) return stop();
            const end = tops[tops.length - 1];
            const start = scrollY >= end - 4 ? 0 : scrollY;
            if (start === 0) lenis.scrollTo(0, { immediate: true });
            setPlaying(true);
            lenis.scrollTo(end, {
                duration: TOUR_SECONDS * (end - start) / end,
                easing: n => n,
                onComplete: () => setPlaying(false),
            });
        });
        // Any scroll, touch or key from the visitor takes control back
        addEventListener('wheel', stop, { passive: true });
        addEventListener('touchstart', e => { if (e.target !== play) stop(); }, { passive: true });
        addEventListener('keydown', e => { if (e.target !== play) stop(); });
    }

    // Keyboard users: tabbing to a link brings its beat on stage
    beats.forEach((beat, i) => beat.el.addEventListener('focusin', () => {
        if (Math.abs(scrollY - tops[i]) > vh * .8) scrollTo(0, tops[i]);
    }));

    // ── 7. The lock screen shows the real time in Lagos ─────────────
    function tick() {
        const now = new Date(), zone = { timeZone: 'Africa/Lagos' };
        document.getElementById('clock').textContent =
            now.toLocaleTimeString('en-GB', { ...zone, hour: '2-digit', minute: '2-digit' });
        document.getElementById('date').textContent =
            now.toLocaleDateString('en-GB', { ...zone, weekday: 'long', day: 'numeric', month: 'long' }) + ', Lagos';
    }
    tick();
    setInterval(tick, 10000);

    addEventListener('themechange', () => { readColours(); lastY = -1; });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    readColours();
    measure();
    requestAnimationFrame(frame);
})();
