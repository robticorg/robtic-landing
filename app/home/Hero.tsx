'use client';

import { useEffect, useRef } from 'react';
import { afterBoot } from '../after-boot';

// Robtic's hero: the character stands in the dark, seen only by the light on its edge, between two rows of towers.
// A round lens looks it over and shows it lit and closer. One line of words, nothing else.
//   art     public/rl/robtic/site/hero: robot-dark + robot-lit are the same crop, so the lens lines up with the edge.
//   lens    a circle that moves one way while the lit picture inside moves the other; transforms only.
//   mouse   the lens follows it over the hero; without one (touch, idle) it tours the stops below.
// Without JavaScript or with reduced motion the lens rests on the right eye.

const ART = '/rl/robtic/site/hero';
const ZOOM = 1.16; // how much closer the lens shows the character

// Where the lens stops, as parts of the character's width and height, and how long it stays (ms).
const STOPS: ReadonlyArray<readonly [number, number, number]> = [
    [0.68, 0.4, 2600], [0.335, 0.41, 2400], [0.5, 0.13, 1500], [0.95, 0.42, 1500], [0.68, 0.4, 2400], [0.1, 0.43, 1500], [0.335, 0.41, 2400],
];

export default function Hero() {
    const root = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const lens = useRef<HTMLDivElement>(null);
    const lit = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const hero = root.current!, box = stage.current!, glass = lens.current!, picture = lit.current!;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let w = 0, h = 0, size = 0;
        let x = STOPS[0][0], y = STOPS[0][1], tx = x, ty = y;
        let stop = 0, until = 0, last = 0, frame = 0, seen = true, ready = false, mouse = false;

        const draw = () => {
            glass.style.transform = `translate3d(${x * w - size / 2}px, ${y * h - size / 2}px, 0)`;
            picture.style.transform = `translate3d(${size / 2 - x * w * ZOOM}px, ${size / 2 - y * h * ZOOM}px, 0) scale(${ZOOM})`;
        };
        const measure = () => {
            w = box.offsetWidth; h = box.offsetHeight; size = glass.offsetWidth;
            picture.style.width = `${w}px`;
            picture.style.height = `${h}px`;
            draw();
        };
        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (!mouse && now > until) {
                stop = (stop + 1) % STOPS.length;
                [tx, ty] = STOPS[stop];
                until = now + STOPS[stop][2] + 1400;
            }
            // Ease towards the target at the same pace on a 60 Hz and a 144 Hz screen.
            const k = 1 - Math.exp(-dt * (mouse ? 7 : 2.4));
            x += (tx - x) * k;
            y += (ty - y) * k;
            draw();
        };
        const play = () => {
            cancelAnimationFrame(frame);
            if (still || !ready || !seen || document.hidden) return;
            last = performance.now();
            until = Math.max(until, last + 1800);
            frame = requestAnimationFrame(tick);
        };

        const move = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            const r = box.getBoundingClientRect();
            mouse = true;
            tx = Math.min(1.05, Math.max(-0.05, (e.clientX - r.left) / r.width));
            ty = Math.min(0.9, Math.max(0, (e.clientY - r.top) / r.height));
        };
        const leave = () => { mouse = false; until = performance.now() + 500; };

        measure();
        const sizes = new ResizeObserver(measure);
        sizes.observe(box);
        sizes.observe(glass);
        const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); });
        view.observe(hero);
        document.addEventListener('visibilitychange', play);
        if (!still) {
            hero.addEventListener('pointermove', move, { passive: true });
            hero.addEventListener('pointerleave', leave);
        }
        const cancelBoot = afterBoot(() => { ready = true; play(); });
        return () => {
            cancelBoot();
            cancelAnimationFrame(frame);
            sizes.disconnect();
            view.disconnect();
            document.removeEventListener('visibilitychange', play);
            hero.removeEventListener('pointermove', move);
            hero.removeEventListener('pointerleave', leave);
        };
    }, []);

    return (
        <section className="hh" ref={root} aria-labelledby="hh-title">
            <div className="hh-city" aria-hidden="true">
                <span className="hh-side hh-left"><img src={`${ART}/city-left.webp`} alt="" width={1280} height={1440} /></span>
                <span className="hh-side hh-right"><img src={`${ART}/city-right.webp`} alt="" width={1280} height={1440} /></span>
            </div>
            <div className="hh-glow" aria-hidden="true" />
            <div className="hh-stage" ref={stage}>
                <div className="hh-bot" aria-hidden="true">
                    <img className="hh-dark" src={`${ART}/robot-dark.webp`} alt="" width={1065} height={1195} fetchPriority="high" />
                    <div className="hh-lens" ref={lens}>
                        <div className="hh-glass"><img ref={lit} src={`${ART}/robot-lit.webp`} alt="" width={1065} height={1195} /></div>
                    </div>
                </div>
                <h1 id="hh-title" className="hh-title"><span>RobTic</span> <span>your workflow</span></h1>
            </div>
        </section>
    );
}
