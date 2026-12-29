import { useEffect } from 'react';
import type { RefObject } from 'react';

// The scenes that hold the screen while the page scrolls: the two islands (useIslands) and the
// door of the one account (useDoor).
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
//   0.08 - 0.95  the ways to sign in go into the door, one after another
//   0.72 - 1.05  it opens; 1 - 1.35 the bridges light up; 1.25 - 1.6 the islands
//   1.1  - 1.6   what it means, in words; the islands' names
//   1.6  - 2     held
//   2    - 2.6   through the door, and the scene fades into the page while the next section rises
// DOOR is also in services.css (.js .ac, height).
const DOOR = 2.6;

export function useDoor(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const get = (s: string) => el.querySelector<HTMLElement>(s)!;
        const pin = get('.ac-pin'), scene = get('.ac-scene'), door = get('.ac-door'), glow = get('.ac-glow'), said = get('.ac-said'), title = get('.ac-words');
        const lit = ['.ac-l1', '.ac-l2', '.ac-l3'].map(get), tags = [get('.ac-tag-h'), get('.ac-tag-d')];
        const ways = [...el.querySelectorAll<HTMLElement>('.ac-ways li')];
        // From each way's place to the door, from the layout alone (offsets ignore transforms).
        let paths: Array<readonly [number, number]> = [], open = -1;
        const place = (e: HTMLElement) => {
            let x = e.offsetWidth / 2, y = e.offsetHeight / 2;
            for (let n: HTMLElement | null = e; n && n !== pin; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; }
            return [x, y] as const;
        };
        const measure = () => {
            const [dx, dy] = place(door);
            paths = ways.map((w) => { const [x, y] = place(w); return [dx - x, dy - y] as const; });
        };
        const draw = (u: number) => {
            ways.forEach((w, i) => {
                const k = part(u, 0.08 + i * 0.15, 0.5 + i * 0.15), s = smooth(k), side = i < 2 ? -1 : 1;
                const arc = Math.sin(Math.PI * s) * 46 * side;
                w.style.transform = `translate3d(${paths[i][0] * s + arc}px, ${paths[i][1] * s}px, 0) scale(${1 - 0.72 * s * s})`;
                w.style.opacity = String(1 - part(k, 0.86, 1));
                (w.lastElementChild as HTMLElement).style.opacity = String(1 - part(k, 0, 0.22));
            });
            const opens = smooth(part(u, 0.72, 1.05)), told = land(part(u, 1.1, 1.45)), out = smooth(part(u, 2, 2.6));
            [opens, smooth(part(u, 1, 1.35)), smooth(part(u, 1.25, 1.6))].forEach((v, i) => { lit[i].style.opacity = String(v); });
            glow.style.opacity = String(opens);
            said.style.opacity = String(told);
            said.style.transform = `translate3d(0, ${(1 - told) * 18}px, 0)`;
            tags.forEach((t) => {
                const k = land(part(u, 1.35, 1.65));
                t.style.opacity = String(k * (1 - part(u, 2, 2.2)));
                t.style.transform = `translate3d(0, ${(1 - k) * 16}px, 0)`;
            });
            title.style.opacity = String(1 - part(u, 2, 2.3));
            title.style.transform = `translate3d(0, ${out * -9}svh, 0)`;
            scene.style.transform = `scale(${1 + out * 0.9})`;
            scene.style.opacity = String(1 - smooth(part(u, 2.1, 2.6)));
            open = u;
        };
        // The paintings are fetched and unpacked before the door arrives.
        const near = new IntersectionObserver((seen) => {
            if (!seen.some((e) => e.isIntersecting)) return;
            near.disconnect();
            el.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}); });
        }, { rootMargin: '200% 0px' });
        near.observe(el);
        measure();
        const again = () => { measure(); if (open >= 0) draw(open); };
        window.addEventListener('resize', again);
        const stop = follow(el, pin, DOOR, draw);
        return () => { stop(); near.disconnect(); window.removeEventListener('resize', again); };
    }, [root]);
}
