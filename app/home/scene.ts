import { useEffect } from 'react';
import type { RefObject } from 'react';

// The scenes that hold the screen while the page scrolls: the two islands (useIslands) and the
// door of the one account (useDoor) on the home page, and the building of the Hosting page (useHouse).
// Only transform and opacity change.

/** How far u is between a and b, 0 to 1. */
const part = (u: number, a: number, b: number) => Math.min(1, Math.max(0, (u - a) / (b - a)));
const smooth = (k: number) => k * k * (3 - 2 * k);
const land = (k: number) => 1 - Math.pow(1 - k, 3);

/** Calls draw(u) with how far el has scrolled past its still screen, in screens, 0 to length. The value follows the scroll
 *  softly, so a mouse wheel's steps don't show. */
function follow(el: HTMLElement, pin: HTMLElement, length: number, draw: (u: number) => void) {
    let u = -1, to = 0, frame = 0, last = 0;
    const tick = (now: number) => {
        const k = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 9);
        last = now;
        u += (to - u) * k;
        const there = Math.abs(to - u) < 0.0008;
        if (there) u = to;
        draw(u);
        frame = there ? 0 : requestAnimationFrame(tick);
    };
    const read = () => {
        to = Math.min(length, Math.max(0, -el.getBoundingClientRect().top / pin.offsetHeight));
        if (u < 0 || Math.abs(to - u) > 1.5) { u = to; draw(u); return; } // refreshed further down, or a jump: no replay
        if (!frame && to !== u) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', read);
        window.removeEventListener('resize', read);
    };
}

// The two islands (home/Services.tsx), the top of the page.
//   0    - 0.08  held
//   0.08 - 0.95  the words go down behind the islands and the clouds
//   0.85 - 1.4   the scene comes closer and fades into the page while the next section rises
// ISLES is also in services.css (.js .sv, height).
const ISLES = 1.4;

export function useIslands(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const get = (s: string) => el.querySelector<HTMLElement>(s)!;
        const pin = get('.sv-pin'), words = get('.sv-words'), sky = get('.sv-sky'), isles = get('.sv-isles');
        // Reached with the keyboard before it shows, or after it left: go to where it is whole.
        const reach = (e: FocusEvent) => {
            if ((e.target as HTMLElement).matches(':focus-visible')) get('.sv-here').scrollIntoView({ behavior: 'instant' });
        };
        el.addEventListener('focusin', reach);
        const stop = follow(el, pin, ISLES, (u) => {
            const down = smooth(part(u, 0.08, 0.95)), gone = smooth(part(u, 0.85, 1.4));
            words.style.transform = `translate3d(0, ${down * 78}svh, 0)`;
            words.style.opacity = String(1 - part(u, 0.55, 0.85));
            words.style.pointerEvents = u > 0.5 ? 'none' : '';
            isles.style.transform = `translate3d(0, ${gone * 7}%, 0) scale(${1 + gone * 0.14})`;
            isles.style.opacity = String(1 - gone);
            sky.style.opacity = String(1 - smooth(part(u, 0.95, 1.4)));
        });
        return () => { stop(); el.removeEventListener('focusin', reach); };
    }, [root]);
}

// One account's door (home/Account.tsx).
//   0.1  - 0.7   it opens; 0.55 - 0.95 the bridges light up; 0.8 - 1.2 the islands
//   1.2  - 1.35  held
//   1.35 - 1.95  through the door, and the scene fades into the page while the next section rises
// DOOR is also in services.css (.js .ac, height).
const DOOR = 1.95;

export function useDoor(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const get = (s: string) => el.querySelector<HTMLElement>(s)!;
        const pin = get('.ac-pin'), scene = get('.ac-scene'), glow = get('.ac-glow'), title = get('.ac-words');
        const lit = ['.ac-l1', '.ac-l2', '.ac-l3'].map(get);
        const draw = (u: number) => {
            const opens = smooth(part(u, 0.1, 0.7)), out = smooth(part(u, 1.35, 1.95));
            [opens, smooth(part(u, 0.55, 0.95)), smooth(part(u, 0.8, 1.2))].forEach((v, i) => { lit[i].style.opacity = String(v); });
            glow.style.opacity = String(opens);
            title.style.opacity = String(1 - part(u, 1.35, 1.65));
            title.style.transform = `translate3d(0, ${out * -9}svh, 0)`;
            scene.style.transform = `scale(${1 + out * 0.9})`;
            scene.style.opacity = String(1 - smooth(part(u, 1.45, 1.95)));
        };
        // The paintings are fetched and unpacked before the door arrives.
        const near = new IntersectionObserver((seen) => {
            if (!seen.some((e) => e.isIntersecting)) return;
            near.disconnect();
            el.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}); });
        }, { rootMargin: '200% 0px' });
        near.observe(el);
        const stop = follow(el, pin, DOOR, draw);
        return () => { stop(); near.disconnect(); };
    }, [root]);
}

// The Hosting page's building (hosting/House.tsx).
//   0    - 0.85  the floors light up, from the third to the top one (the lowest two are lit from the start)
//   0.85 - 1.05  held
//   0.95 - 1.2   the words leave
//   1.05 - 1.65  closer to the building, and the scene fades while its server hall (hosting/Bring.tsx) rises over it
// HOUSE is also in services.css (.js .hs, height).
const HOUSE = 1.65;

export function useHouse(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const get = (s: string) => el.querySelector<HTMLElement>(s)!;
        const pin = get('.hs-pin'), scene = get('.hs-scene'), words = get('.hs-words');
        const floors = ['.hs-f3', '.hs-f4', '.hs-f5'].map(get);
        // Reached with the keyboard after it left: back to where it is whole.
        const reach = (e: FocusEvent) => {
            if ((e.target as HTMLElement).matches(':focus-visible')) el.scrollIntoView({ behavior: 'instant' });
        };
        el.addEventListener('focusin', reach);
        const stop = follow(el, pin, HOUSE, (u) => {
            const out = smooth(part(u, 1.05, 1.65));
            floors.forEach((f, i) => { f.style.opacity = String(smooth(part(u, 0.08 + i * 0.26, 0.3 + i * 0.26))); });
            words.style.opacity = String(1 - part(u, 0.95, 1.2));
            words.style.transform = `translate3d(0, ${out * -9}svh, 0)`;
            words.style.pointerEvents = u > 1.1 ? 'none' : '';
            scene.style.transform = `scale(${1 + out * 0.5})`;
            scene.style.opacity = String(1 - smooth(part(u, 1.15, 1.65)));
        });
        return () => { stop(); el.removeEventListener('focusin', reach); };
    }, [root]);
}

// The Hosting page's server hall (hosting/Room.tsx), on the screen for as long as its sections last (T screens).
//   0.25 - 0.9   it dims, as the first section leaves; it lights up again around the last one, T - 2.4 to T - 1.6
//   0    - T     slowly towards the window
export function useRoom(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const art = el.querySelector<HTMLElement>('.rm-art')!, img = el.querySelector<HTMLElement>('.rm-art picture')!, dim = el.querySelector<HTMLElement>('.rm-dim')!;
        return follow(el, art, Infinity, (u) => {
            const length = Math.max(1, el.offsetHeight / art.offsetHeight - 1);
            const near = Math.min(1, u / length), tall = art.offsetHeight > art.offsetWidth;
            img.style.transform = `scale(${1 + near * (tall ? 0.25 : 0.55)})`;
            dim.style.opacity = String(smooth(part(u, 0.25, 0.9)) * (1 - 0.6 * smooth(part(u, length - 2.4, length - 1.6))));
        });
    }, [root]);
}
