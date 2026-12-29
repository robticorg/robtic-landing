'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

// What RobTic is, told by one line: it leaves the character's fingertip, draws an app, a Discord server and a team, and
// comes back to him. Drawn once when the section is reached; after that a small light keeps running along it.
//   two drawings   wide (the line runs across) and tall (it runs down, for phones); CSS shows one of them.
//   one route      a single path passes behind all three cards, so the light really goes through everything.
//   --at           when a thing appears, in ms after the start: the moment the line reaches it.
// Without JavaScript or with reduced motion the finished drawing simply shows.

const ROBOT = '/rl/robtic/site/hero/robot-point.webp'; // 703 x 900, fingertip at 626, 295

type Spot = { x: number; y: number; at: number; label: readonly [number, number] };
type Plan = { name: 'wide' | 'tall'; box: string; card: number; robot: readonly [number, number, number, number]; route: string; spots: readonly [Spot, Spot, Spot] };

const WIDE: Plan = {
    name: 'wide', box: '0 0 1360 632', card: 1.2, robot: [0, 110, 406, 520],
    route: 'M362 280C415 268 415 206 470 206L746 206C785 206 736 416 775 416L1051 416C1090 416 1041 206 1080 206L1218 206L1218 520Q1218 590 1148 590L262 590',
    spots: [
        { x: 470, y: 110, at: 189, label: [115, -20] },
        { x: 775, y: 320, at: 884, label: [115, -20] },
        { x: 1080, y: 110, at: 1579, label: [115, -20] },
    ],
};
const TALL: Plan = {
    name: 'tall', box: '0 0 360 920', card: 1, robot: [14, 0, 234, 300],
    route: 'M222 98C300 88 325 130 325 190C325 260 240 260 240 330L240 410L125 410C70 410 70 450 70 530L70 610L235 610C290 610 290 650 290 740L290 800',
    spots: [
        { x: 125, y: 330, at: 1048, label: [115, 192] },
        { x: 5, y: 535, at: 2100, label: [115, 192] },
        { x: 125, y: 740, at: 3350, label: [115, 192] },
    ],
};

const LABELS = ['Your apps', 'Your Discord server', 'Your team'];
const at = (ms: number) => ({ ['--at' as string]: `${ms}ms` });

/** Every picture is 230 x 160: first its outline is drawn, then the coloured one fades in over it. */
const PICTURES: ReadonlyArray<{ lines: ReactNode; colour: ReactNode }> = [
    {
        lines: <><path pathLength={1} d="M0 36H230" /><path pathLength={1} d="M22 64H96M22 88H150M22 112H120M22 136H74" /></>,
        colour: (
            <>
                <path d="M0 36H230" stroke="#29436f" />
                <circle cx="20" cy="18" r="4.5" fill="#3a5686" /><circle cx="35" cy="18" r="4.5" fill="#3a5686" /><circle cx="50" cy="18" r="4.5" fill="#3a5686" />
                <g strokeWidth="8" strokeLinecap="round"><path d="M22 64H96" stroke="#1793ff" /><path d="M112 64H168" stroke="#35507f" /><path d="M38 88H150" stroke="#6cc0ff" /><path d="M38 112H120" stroke="#35507f" /><path d="M22 136H74" stroke="#1793ff" /></g>
                <rect x="150" y="122" width="64" height="24" rx="12" fill="#0c2f2a" /><circle cx="164" cy="134" r="4.5" fill="#34d399" /><text x="174" y="138.5" className="br-tag" fill="#7ff0c5">Live</text>
            </>
        ),
    },
    {
        lines: <><circle pathLength={1} cx="34" cy="48" r="17" /><path pathLength={1} d="M64 40H120M64 60H186" /><circle pathLength={1} cx="34" cy="110" r="17" /><path pathLength={1} d="M64 102H108M64 122H160" /></>,
        colour: (
            <>
                <circle cx="34" cy="48" r="17" fill="#5865f2" /><path d="M27 46v5M41 46v5" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
                <circle cx="34" cy="110" r="17" fill="#2b8cff" /><circle cx="34" cy="105" r="5.5" fill="#dcecff" /><path d="M24 120a10 8 0 0 1 20 0" fill="#dcecff" />
                <g strokeWidth="8" strokeLinecap="round"><path d="M64 38H112" stroke="#aab4ff" /><path d="M64 58H190" stroke="#35507f" /><path d="M64 100H104" stroke="#8fc6ff" /><path d="M64 120H158" stroke="#35507f" /></g>
                <rect x="172" y="108" width="42" height="24" rx="12" fill="#1c2556" /><path d="M185 125l8-9 8 9" stroke="#aab4ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
        ),
    },
    {
        lines: <><circle pathLength={1} cx="115" cy="58" r="20" /><path pathLength={1} d="M79 124a36 32 0 0 1 72 0" /><circle pathLength={1} cx="50" cy="72" r="15" /><circle pathLength={1} cx="180" cy="72" r="15" /></>,
        colour: (
            <>
                <g fill="#274b86"><circle cx="50" cy="72" r="15" /><path d="M22 126a28 27 0 0 1 56 0z" /><circle cx="180" cy="72" r="15" /><path d="M152 126a28 27 0 0 1 56 0z" /></g>
                <circle cx="115" cy="58" r="20" fill="#1793ff" /><path d="M77 128a38 35 0 0 1 76 0z" fill="#1793ff" stroke="#0d1c38" strokeWidth="5" />
                <circle cx="135" cy="42" r="8" fill="#34d399" stroke="#0d1c38" strokeWidth="4" />
            </>
        ),
    },
];

function Drawing({ plan }: { plan: Plan }) {
    const id = `br-${plan.name}`;
    const [x, y, w, h] = plan.robot;
    return (
        <svg className={`br-art ${id}`} viewBox={plan.box} aria-hidden="true">
            <defs>
                <linearGradient id={`${id}-card`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#122546" /><stop offset="1" stopColor="#0b1730" /></linearGradient>
            </defs>
            <path className="br-route" pathLength={1} d={plan.route} />
            <path className="br-light" pathLength={1} d={plan.route} />
            <image className="br-robot" href={ROBOT} x={x} y={y} width={w} height={h} />
            {plan.spots.map((s, i) => (
                <g key={LABELS[i]} transform={`translate(${s.x} ${s.y}) scale(${plan.card})`} style={at(s.at)}>
                    <rect className="br-back" width="230" height="160" rx="18" />
                    <g className="br-colour">
                        <rect width="230" height="160" rx="18" fill={`url(#${id}-card)`} stroke="#3b68ad" strokeWidth="1.5" />
                        {PICTURES[i].colour}
                    </g>
                    <g className="br-lines"><rect pathLength={1} width="230" height="160" rx="18" />{PICTURES[i].lines}</g>
                    <text className="br-label" x={s.label[0]} y={s.label[1]}>{LABELS[i]}</text>
                </g>
            ))}
        </svg>
    );
}

export default function Brand() {
    const root = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = root.current!;
        // "on" plays the drawing once, when the section passes the middle of the screen (not by how much of it shows: on a
        // low screen it is several screens tall). "live" lets the light run only while the section can be seen.
        const start = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            el.setAttribute('data-on', '');
            start.disconnect();
        }, { rootMargin: '0px 0px -50% 0px' });
        const live = new IntersectionObserver(([e]) => { el.toggleAttribute('data-live', e.isIntersecting); });
        start.observe(el);
        live.observe(el);
        return () => { start.disconnect(); live.disconnect(); };
    }, []);

    return (
        <section className="br" ref={root} aria-labelledby="br-title">
            <div className="br-in">
                <div className="br-head">
                    <h2 id="br-title">Your apps, your server, your team. <em>One place.</em></h2>
                    <p>RobTic keeps your apps online, looks after your Discord server and helps your team work together.</p>
                </div>
                <Drawing plan={WIDE} />
                <Drawing plan={TALL} />
            </div>
        </section>
    );
}
