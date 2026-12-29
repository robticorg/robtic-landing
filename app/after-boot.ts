'use client';

/** Runs once the loading screen has stepped aside (at once when none is showing): the eyes, or on the home page the
    drawing of the character (html[data-intro], see app/home/Hero.tsx). */
export function afterBoot(run: () => void): () => void {
    const html = document.documentElement;
    const boot = document.getElementById('robtic-boot');
    const showing = () => (html.dataset.intro
        ? html.dataset.intro === 'draw'
        : !!boot && !html.hasAttribute('data-booted') && boot.style.display !== 'none' && !boot.classList.contains('done') && getComputedStyle(boot).visibility !== 'hidden');
    if (!showing()) { run(); return () => {}; }
    const obs = new MutationObserver(() => { if (!showing()) { stop(); run(); } });
    obs.observe(html, { attributes: true, attributeFilter: ['data-intro', 'data-booted'] });
    if (boot) obs.observe(boot, { attributes: true, attributeFilter: ['class', 'style'] });
    const t = window.setTimeout(() => { stop(); run(); }, 7500);
    const stop = () => { obs.disconnect(); window.clearTimeout(t); };
    return stop;
}
