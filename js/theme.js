// Light / dark switch. The choice is remembered in this browser.
document.getElementById('theme')?.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
    dispatchEvent(new Event('themechange')); // js/story.js re-reads the page colours
});
