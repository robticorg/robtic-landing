'use client';

import { useEffect, useRef, useState } from 'react';
import { useEyes } from './home/eyes';
import { art } from '@/lib/season';

// The Robtic character sitting on the T of the footer's name. Same live eyes as at the top of the home page
// (home/eyes.ts): they follow the mouse, look around and blink. The picture has no eyes of its own.

const W = 720, H = 976;
/** Middle and half size of each eye, in the picture's pixels. */
const EYES = [[270.3, 232.4, 39.2, 42.5], [440.9, 232.4, 42.3, 43.8]] as const;
const LIVE = { bot: '.sitter', pupil: '.sit-pupil', lid: '.sit-lid', reach: 13, middle: [0.5, 0.238] } as const;

export default function Sitter() {
    const root = useRef<HTMLSpanElement>(null);
    // No eyes before the body: the picture loads late, near the end of the page.
    const [here, setHere] = useState(false);
    useEffect(() => { if (root.current?.querySelector('img')?.complete) setHere(true); }, []);
    useEyes(root, LIVE);
    return (
        <span ref={root}>
            <span className="sitter">
                <img src={art('/rl/robtic/site/robot-sit.webp')} alt="" width={W} height={H} loading="lazy" onLoad={() => setHere(true)} />
                <svg viewBox={`0 0 ${W} ${H}`} style={{ opacity: here ? 1 : 0 }}>
                    {EYES.map(([x, y, rx, ry]) => (
                        <g key={x} transform={`translate(${x} ${y})`}>
                            <g className="sit-lid">
                                <ellipse rx={rx} ry={ry} fill="#fbfcff" />
                                <g className="sit-pupil"><ellipse rx={rx * 0.55} ry={ry * 0.6} fill="#04060c" /><circle cx={rx * 0.2} cy={ry * -0.3} r={rx * 0.17} fill="#c3c7cf" /></g>
                            </g>
                        </g>
                    ))}
                </svg>
            </span>
        </span>
    );
}
