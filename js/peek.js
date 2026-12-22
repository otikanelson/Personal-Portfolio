// When the site loads at the top, Nelson leans in from the right, has a look, and leaves.
(() => {
    const me = document.getElementById('peek');
    const play = document.getElementById('play');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!window.gsap || calm || scrollY > 40 || location.hash) { me.remove(); return; }

    const leave = () => gsap.to(me, { xPercent: 110, rotation: 6, duration: .7, ease: 'power2.in', overwrite: true, onComplete: () => { me.remove(); gsap.to(play, { autoAlpha: 1, duration: .3 }); } });

    me.decode().then(() => {
        gsap.set(play, { autoAlpha: 0 }); // he stands where the button is
        gsap.timeline({ delay: .5 })
            .set(me, { autoAlpha: 1, xPercent: 110, rotation: 6 })
            .to(me, { xPercent: 24, rotation: -13, duration: 1.1, ease: 'back.out(1.3)' })
            .to(me, { rotation: -9, duration: .7, ease: 'sine.inOut' }, '+=.2')
            .add(leave, '+=.7');
        addEventListener('scroll', function off() { // don't make anyone wait for him
            if (scrollY < 40) return;
            removeEventListener('scroll', off);
            if (me.isConnected) leave();
        }, { passive: true });
    }).catch(() => me.remove());
})();
