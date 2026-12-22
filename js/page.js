// Smooth scrolling for the ordinary pages.
if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) new Lenis({ lerp: .1, autoRaf: true });
