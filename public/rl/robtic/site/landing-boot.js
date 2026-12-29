// Robtic landing: the name drawn while the page loads. It is always drawn to its end, then fills and fades once the page is there.
(function () {
    var boot = document.getElementById('robtic-boot');
    if (!boot) return;
    // Moving between the site's own pages (the rule in the page's head, app/layout.tsx): no loading screen.
    if (document.documentElement.hasAttribute('data-booted')) return;
    // /discord draws the character instead (app/discord/Hero.tsx).
    if (document.documentElement.hasAttribute('data-intro')) {
        boot.style.display = 'none';
        document.documentElement.setAttribute('data-booted', '1');
        return;
    }
    var ready = false, drawn = false;
    document.documentElement.style.overflow = 'hidden';
    var hide = function () {
        if (!ready || !drawn || boot.className) return;
        boot.className = 'done';
        document.documentElement.style.overflow = '';
        // A flag on <html> React never touches: the loading screen stays gone even if React re-renders the layout.
        setTimeout(function () { boot.style.display = 'none'; document.documentElement.setAttribute('data-booted', '1'); }, 750);
    };
    var end = function () { drawn = true; hide(); };
    var lines = boot.getAnimations ? boot.getAnimations({ subtree: true }).filter(function (a) { return a.animationName === 'robtic-boot-draw'; }) : [];
    Promise.all(lines.map(function (a) { return a.finished; })).then(end, end);
    setTimeout(end, 2500);
    // The script can start after the page has already loaded: then it is ready now.
    if (document.readyState === 'complete') ready = true;
    else window.addEventListener('load', function () { ready = true; hide(); });
    // Never stay over the page: at most 4 seconds, whatever happens.
    setTimeout(function () { ready = drawn = true; hide(); }, 4000);
})();
