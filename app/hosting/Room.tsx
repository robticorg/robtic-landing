'use client';

import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useRoom } from '../home/scene';

// The data center's server hall, around everything between the opening and the FAQ: the visitor walks in once, the hall
// stays on the screen while the sections pass through it, and the scroll goes slowly towards its window
// (home/scene.ts, useRoom). It dims behind the sections, so they read well, and lights up again for the last line.

const ART = '/rl/robtic/site/hero';

export default function Room({ children }: { children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null);
    useRoom(root);
    return (
        <div className="rm" ref={root}>
            <div className="rm-bg" aria-hidden="true">
                <div className="rm-art">
                    <picture>
                        <source media="(max-width: 900px) and (orientation: portrait)" srcSet={`${ART}/hall-tall.webp`} />
                        <img src={`${ART}/hall-wide.webp`} alt="" decoding="async" />
                    </picture>
                    <i className="rm-dim" />
                </div>
            </div>
            {children}
        </div>
    );
}
