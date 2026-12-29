import { useEffect } from 'react';
import type { RefObject } from 'react';
import { afterBoot } from '../after-boot';

// The character's eyes, for every place he stands on the home page: the pupils follow the mouse or a finger, look around
// when nobody moves, and blink. When the scene puts something in his hands he looks at it first, then back at the mouse. Nothing runs while he is off the screen.

type Eyes = {
    bot: string; // the element he is drawn in
    pupil: string;
    lid: string;
    reach: number; // how far a pupil moves from the middle of its eye, in the picture's pixels
    middle: readonly [number, number]; // the point between his eyes, as a part of the element's width and height
    things?: Readonly<Record<string, string>>; // what can appear: the scene's data-look (home/scene.ts) -> the element
};

// Where it looks by itself, from -1 to 1 across and down, and for how long (ms).
const GLANCES: ReadonlyArray<readonly [number, number, number]> = [
    [0, 0, 1600], [-0.85, 0.15, 1500], [-0.5, -0.5, 1100], [0.8, -0.1, 1700], [0, 0.55, 1300], [0.55, -0.6, 1200],
];

const WATCH = 1500; // how long he looks at a new thing, and
const LINGER = 450; // how long still, once it has landed

export function useEyes(root: RefObject<HTMLElement | null>, eyes: Eyes) {
    useEffect(() => {
        const hero = root.current!, bot = hero.querySelector<HTMLElement>(eyes.bot)!;
        const pupils = [...hero.querySelectorAll<SVGGElement>(eyes.pupil)], lids = [...hero.querySelectorAll<SVGGElement>(eyes.lid)];
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let x = 0, y = 0, tx = 0, ty = 0, last = 0, frame = 0, glance = 0, seen = true, ready = false;
        let idle = 0, blink = 0, watching = 0, until = 0;
        let mouse: readonly [number, number] | null = null;

        const draw = () => pupils.forEach((p) => p.setAttribute('transform', `translate(${(x * eyes.reach).toFixed(1)} ${(y * eyes.reach).toFixed(1)})`));
        // Runs only while the eyes are moving. Eases at the same pace on a 60 Hz and a 144 Hz screen.
        const tick = (now: number) => {
            const k = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 11);
            last = now;
            x += (tx - x) * k;
            y += (ty - y) * k;
            const there = Math.abs(tx - x) + Math.abs(ty - y) < 0.004;
            draw();
            frame = there ? 0 : requestAnimationFrame(tick);
        };
        const look = (nx: number, ny: number) => {
            const far = Math.max(1, Math.hypot(nx, ny)); // stay inside the round eye
            tx = nx / far; ty = ny / far;
            if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
        };
        const wander = () => {
            window.clearTimeout(idle);
            if (still || !ready || !seen || watching || document.hidden) return;
            const [gx, gy, stay] = GLANCES[glance = (glance + 1) % GLANCES.length];
            look(gx, gy);
            idle = window.setTimeout(wander, stay);
        };
        const shut = () => {
            window.clearTimeout(blink);
            if (still || !ready || !seen || document.hidden) return;
            blink = window.setTimeout(() => {
                lids.forEach((l) => l.animate({ transform: ['scaleY(1)', 'scaleY(.06)', 'scaleY(1)'] }, { duration: 190, easing: 'ease-in-out' }));
                shut();
            }, 2600 + Math.random() * 3600);
        };
        const play = () => { wander(); shut(); };

        const lookAt = (px: number, py: number) => {
            const r = bot.getBoundingClientRect();
            const reach = Math.max(260, Math.min(window.innerWidth, window.innerHeight) * 0.42);
            look((px - (r.left + r.width * eyes.middle[0])) / reach, (py - (r.top + r.height * eyes.middle[1])) / reach);
        };
        const follow = (e: PointerEvent) => {
            mouse = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null;
            if (!ready || !seen || watching) return;
            lookAt(e.clientX, e.clientY);
            window.clearTimeout(idle);
            idle = window.setTimeout(wander, 3500);
        };

        // Something appears in a hand: his eyes stay on it while it comes up, then return to where the mouse is.
        const done = () => {
            window.clearInterval(watching);
            watching = 0;
            if (!mouse) { wander(); return; }
            lookAt(mouse[0], mouse[1]);
            window.clearTimeout(idle);
            idle = window.setTimeout(wander, 3500);
        };
        const appear = () => {
            const thing = eyes.things?.[hero.dataset.look ?? ''];
            window.clearTimeout(until);
            if (!thing) { until = window.setTimeout(done, watching ? LINGER : 0); return; }
            const el = hero.querySelector(thing)!;
            const watch = () => {
                const r = bot.getBoundingClientRect(), t = el.getBoundingClientRect();
                const dx = t.left + t.width / 2 - (r.left + r.width * eyes.middle[0]), dy = t.top + t.height / 2 - (r.top + r.height * eyes.middle[1]);
                const far = Math.hypot(dx, dy) || 1;
                look(dx / far, dy / far);
            };
            window.clearInterval(watching);
            window.clearTimeout(idle);
            watching = window.setInterval(watch, 80);
            watch();
            until = window.setTimeout(done, WATCH);
        };

        const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); });
        view.observe(bot);
        const news = new MutationObserver(appear);
        if (eyes.things && !still) news.observe(hero, { attributeFilter: ['data-look'] });
        document.addEventListener('visibilitychange', play);
        window.addEventListener('pointermove', follow, { passive: true });
        window.addEventListener('pointerdown', follow, { passive: true });
        const cancelBoot = afterBoot(() => { ready = true; idle = window.setTimeout(wander, 2600); shut(); });
        return () => {
            cancelBoot();
            cancelAnimationFrame(frame);
            window.clearTimeout(idle);
            window.clearTimeout(blink);
            window.clearInterval(watching);
            window.clearTimeout(until);
            view.disconnect();
            news.disconnect();
            document.removeEventListener('visibilitychange', play);
            window.removeEventListener('pointermove', follow);
            window.removeEventListener('pointerdown', follow);
        };
    }, [root, eyes]);
}
