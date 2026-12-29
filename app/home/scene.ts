import { useEffect } from 'react';
import type { RefObject } from 'react';

// The two scenes that hold the screen while the page scrolls: the opening (useScene) and the two islands (useIslands).
// Only transform and opacity change.

// The opening scene, moved by the scroll. The screen stays still (.hh-pin is sticky) while u, the distance scrolled in
// screens, runs from 0 to LENGTH:
//   0    - 0.95  the character and the name go down behind the city
//   0.6  - 1.2   the city moves away and fades into the night sky
//   1.05 - 1.6   the character comes back up, close and with open hands
//   1.45 - 1.85  the server lands over one hand, then 2.1 - 2.5 the chat over the other
//   2.95 - 3.5   both, held together, until the page moves on
// LENGTH is also in services.css (.js .hh, height).

const LENGTH = 3.5;
/** When each line of words comes in and goes out. */
const WORDS: ReadonlyArray<readonly [number, number]> = [[1.25, 2.08], [2.12, 2.86], [2.9, 9]];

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

export function useScene(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const get = (s: string) => el.querySelector<HTMLElement>(s)!;
        const bot = get('.hh-bot'), title = get('.hh-title'), away = get('.hh-away'), sky = get('.hh-sky-in');
        const scene = get('.hk'), robot = get('.hk-robot'), things = [get('.hk-server'), get('.hk-chat')];
        const lights = [...el.querySelectorAll<HTMLElement>('.hk-light')], words = [...el.querySelectorAll<HTMLElement>('.hk-words > *')];

        const draw = (u: number) => {
            const down = smooth(part(u, 0, 0.95)), gone = smooth(part(u, 0.6, 1.2)), up = land(part(u, 1.05, 1.6));
            bot.style.transform = `translate3d(0, ${down * 105}svh, 0)`;
            title.style.transform = `translate3d(0, ${down * 92}svh, 0)`;
            title.style.opacity = String(1 - part(u, 0.55, 0.9));
            away.style.transform = `translate3d(0, ${gone * 7}%, 0) scale(${1 + gone * 0.14})`;
            away.style.opacity = String(1 - gone);
            sky.style.opacity = String(1 - 0.45 * part(u, 1, 1.6));
            scene.style.visibility = u > 1.02 ? 'visible' : 'hidden';
            robot.style.transform = `translate3d(0, ${(1 - up) * 108}%, 0)`;
            things.forEach((t, i) => {
                const k = part(u, i ? 2.1 : 1.45, i ? 2.5 : 1.85), s = land(k);
                t.style.transform = `translate3d(0, ${(1 - s) * 55}%, 0) scale(${0.35 + 0.65 * s})`;
                t.style.opacity = String(part(k, 0, 0.45));
                lights[i].style.opacity = String(s);
            });
            words.forEach((w, i) => {
                const come = land(part(u, WORDS[i][0], WORDS[i][0] + 0.22)), go = part(u, WORDS[i][1] - 0.16, WORDS[i][1]);
                w.style.opacity = String(come * (1 - go));
                w.style.transform = `translate3d(0, ${(1 - come) * 26 - go * 22}px, 0)`;
            });
            // Which thing is appearing right now: his eyes go to it (home/eyes.ts).
            const look = u > 1.45 && u < 1.9 ? 'server' : u > 2.1 && u < 2.55 ? 'chat' : '';
            if ((el.dataset.look ?? '') !== look) el.dataset.look = look;
        };
        return follow(el, get('.hh-pin'), LENGTH, draw);
    }, [root]);
}

// The two islands (home/Services.tsx), the same way the opening leaves: the words go down behind the islands and the
// clouds, then the scene comes closer and fades into the page while the next section rises.
// ISLES is also in services.css (.js .sv, height).
const ISLES = 1.45;

export function useIslands(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const get = (s: string) => el.querySelector<HTMLElement>(s)!;
        const words = get('.sv-words'), sky = get('.sv-sky'), isles = get('.sv-isles');
        return follow(el, get('.sv-pin'), ISLES, (u) => {
            const down = smooth(part(u, 0.04, 0.95)), gone = smooth(part(u, 0.65, 1.25));
            words.style.transform = `translate3d(0, ${down * 78}svh, 0)`;
            words.style.opacity = String(1 - part(u, 0.55, 0.85));
            words.style.pointerEvents = u > 0.5 ? 'none' : '';
            isles.style.transform = `translate3d(0, ${gone * 7}%, 0) scale(${1 + gone * 0.14})`;
            isles.style.opacity = String(1 - gone);
            sky.style.opacity = String(1 - smooth(part(u, 0.75, 1.3)));
        });
    }, [root]);
}
