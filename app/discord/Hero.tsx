'use client';

import { useEffect, useRef } from 'react';
import { useEyes } from '../home/eyes';
import Keeper, { KEEPER_EYES } from './Keeper';
import { NAME, NAME_BOX } from '../robtic-name';
import { EYES, LINES, OUTLINE, SIZE } from './robot-lines';
import { useScene } from '../home/scene';

// Robtic Discord's opening: the character stands behind the city, and its eyes follow the visitor.
//   layers   the sky with the moon, the name as a giant faint outline, the character, then the city as its own cut-out picture: whatever stands
//            in front of the character simply covers it.
//   opening  this page's loading screen is this same character, drawn line by line (html[data-intro="draw"], set in
//            app/layout.tsx before the first paint). When the drawing and the pictures are ready it turns to "open":
//            the character fills with colour, the city comes up, the eyes open, the name is drawn behind it.
//   scroll   the screen stays while he and the name go down behind the city, the city fades, and he comes back holding
//            what the bots do (home/scene.ts moves it, Keeper.tsx is the second half).
//   eyes     drawn here, not in the picture: they follow the mouse or a finger, look around when nobody moves, blink (home/eyes.ts).

const ART = '/rl/robtic/site/hero';
const WAIT = 4500; // the drawing never waits longer than this for slow pictures

const HERO_EYES = { bot: '.hh-bot', pupil: '.hh-pupil', lid: '.hh-eye', reach: 25, middle: [0.48, 0.4] } as const;

function Layer({ name, size }: { name: 'sky' | 'city'; size: readonly [number, number, number, number] }) {
    return (
        <picture className={`hh-layer hh-${name}`} aria-hidden="true">
            <source media="(orientation: portrait)" srcSet={`${ART}/${name}-tall.webp`} width={size[2]} height={size[3]} />
            <img src={`${ART}/${name}-wide.webp`} alt="" width={size[0]} height={size[1]} fetchPriority="high" />
        </picture>
    );
}

export default function Hero({ addHref }: { addHref: string }) {
    const root = useRef<HTMLElement>(null);
    useScene(root);

    // The opening: wait for the drawing and the pictures, then let the page in.
    useEffect(() => {
        const html = document.documentElement, hero = root.current!;
        if (html.dataset.intro !== 'draw') return;
        const open = () => { if (html.dataset.intro === 'draw') html.dataset.intro = 'open'; };
        if (window.scrollY > window.innerHeight / 2) { open(); return; } // refreshed further down the page
        const drawn = Promise.all(hero.querySelector('.hh-lines')!.getAnimations({ subtree: true }).map((a) => a.finished));
        const loaded = Promise.all([...hero.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
        const late = window.setTimeout(open, WAIT);
        Promise.all([drawn, loaded]).then(open, open);
        return () => window.clearTimeout(late);
    }, []);

    useEyes(root, HERO_EYES);
    useEyes(root, KEEPER_EYES);

    const box = `0 0 ${SIZE.w} ${SIZE.h}`;
    return (
        <section className="hh" ref={root} aria-labelledby="hh-title">
            <div className="hh-pin">
                <div className="hh-view">
                    <div className="hh-sky-in"><Layer name="sky" size={[1920, 1086, 900, 1592]} /></div>
                    <div className="hh-stage">
                        <h1 id="hh-title" className="hh-title">
                            <svg viewBox={NAME_BOX.join(' ')} role="img" aria-label="RobTic Discord">
                                {NAME.map((d, i) => <path key={i} d={d} pathLength={1} style={{ ['--i' as string]: i }} />)}
                            </svg>
                        </h1>
                        <div className="hh-bot" aria-hidden="true">
                            <div className="hh-body"><img src={`${ART}/robot.webp`} alt="" width={SIZE.w} height={SIZE.h} fetchPriority="high" /></div>
                            <svg className="hh-eyes" viewBox={box}>
                                <defs>
                                    <radialGradient id="hh-halo"><stop offset=".62" stopColor="#cfe6ff" stopOpacity=".5" /><stop offset="1" stopColor="#5aa8ff" stopOpacity="0" /></radialGradient>
                                    <radialGradient id="hh-ink"><stop offset=".72" stopColor="#020308" /><stop offset="1" stopColor="#0b1120" /></radialGradient>
                                    {EYES.map((e, i) => <clipPath key={i} id={`hh-clip-${i}`}><ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} transform={`rotate(${e.turn} ${e.cx} ${e.cy})`} /></clipPath>)}
                                </defs>
                                {EYES.map((e, i) => (
                                    <g key={i} className="hh-eye" style={{ transformOrigin: `${e.cx}px ${e.cy}px` }}>
                                        <ellipse cx={e.cx} cy={e.cy} rx={e.rx * 1.42} ry={e.ry * 1.38} fill="url(#hh-halo)" />
                                        <g clipPath={`url(#hh-clip-${i})`}>
                                            <rect x={e.cx - 110} y={e.cy - 110} width="220" height="220" fill="#fbfcff" />
                                            <g className="hh-pupil">
                                                <ellipse cx={e.cx} cy={e.cy} rx="50" ry="60" fill="url(#hh-ink)" transform={`rotate(5 ${e.cx} ${e.cy})`} />
                                                <circle cx={e.cx + 19} cy={e.cy - 33} r="16" fill="#c3c7cf" />
                                            </g>
                                        </g>
                                    </g>
                                ))}
                            </svg>
                            <svg className="hh-lines" viewBox={box}>
                                <path className="o" pathLength={1} d={OUTLINE} />
                                {EYES.map((e, i) => <ellipse key={i} className="e" pathLength={1} cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} transform={`rotate(${e.turn} ${e.cx} ${e.cy})`} />)}
                                {LINES.map((d, i) => <path key={i} pathLength={1} d={d} style={{ ['--i' as string]: i }} />)}
                            </svg>
                        </div>
                    </div>
                    <div className="hh-away"><Layer name="city" size={[2560, 1448, 1080, 1910]} /></div>
                </div>
                <Keeper addHref={addHref} />
            </div>
        </section>
    );
}
