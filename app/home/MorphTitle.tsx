'use client';

import { useEffect, useRef } from 'react';

// Magic UI's Morphing Text, ported: two stacked copies trade blur and opacity, and an SVG threshold filter on the box
// turns the blurred overlap into one melting shape. "RobTic" stays put on its own line; the line under it morphs
// between the phrases. Screen readers get the first phrase; with reduced motion it simply stays.

const MORPH = 1.5; // seconds a morph takes
const HOLD = 2.6; // seconds each phrase stays whole

export default function MorphTitle({ id, lead, texts }: { id: string; lead: string; texts: string[] }) {
    const a = useRef<HTMLSpanElement>(null);
    const b = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const one = a.current, two = b.current;
        if (!one || !two || texts.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let index = 0, morph = 0, cooldown = HOLD, last = performance.now(), frame = 0;
        const paint = (f: number) => {
            two.style.filter = `blur(${Math.min(8 / f - 8, 100)}px)`;
            two.style.opacity = `${Math.pow(f, 0.4) * 100}%`;
            const g = 1 - f;
            one.style.filter = `blur(${Math.min(8 / g - 8, 100)}px)`;
            one.style.opacity = `${Math.pow(g, 0.4) * 100}%`;
            one.textContent = texts[index % texts.length];
            two.textContent = texts[(index + 1) % texts.length];
        };
        const rest = () => {
            morph = 0;
            two.style.filter = 'none'; two.style.opacity = '100%';
            one.style.filter = 'none'; one.style.opacity = '0%';
        };
        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);
            const dt = Math.min(0.1, (now - last) / 1000);
            last = now;
            cooldown -= dt;
            if (cooldown > 0) { rest(); return; }
            morph -= cooldown;
            cooldown = 0;
            let f = morph / MORPH;
            if (f > 1) { cooldown = HOLD; f = 1; }
            paint(f);
            if (f === 1) index++;
        };
        // Start whole on the first phrase (as the server drew it), then hold before the first morph.
        one.style.opacity = '0%';
        two.textContent = texts[0];
        frame = requestAnimationFrame(tick);
        // A hidden tab pauses rAF; don't let the clock jump when it comes back.
        const vis = () => { last = performance.now(); };
        document.addEventListener('visibilitychange', vis);
        return () => { cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', vis); };
    }, [texts]);

    return (
        <h1 id={id} className="hm-title" aria-label={`${lead} ${texts[0]}`}>
            <span className="hm-title-lead" aria-hidden="true">{lead}</span>
            <span className="hm-morph" aria-hidden="true">
                <span ref={a} />
                <span ref={b}>{texts[0]}</span>
            </span>
            <svg className="hm-morph-defs" aria-hidden="true" focusable="false">
                <defs>
                    <filter id="hm-threshold">
                        <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
                    </filter>
                </defs>
            </svg>
        </h1>
    );
}
