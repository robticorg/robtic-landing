'use client';

import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useRoom } from './scene';

// The painted place around everything between a page's opening and its FAQ: the data center's hall on Hosting, the
// Discord town's square on Discord. The visitor walks in once, the place stays on the screen while the sections pass
// through it, and the scroll goes slowly deeper (home/scene.ts, useRoom). It dims behind the sections, so they read
// well, and lights up again for the last line.

const ART = '/rl/robtic/site/hero';

export default function Room({ art, children }: { art: 'hall' | 'square'; children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null);
    useRoom(root);
    return (
        <div className="rm" ref={root}>
            <div className="rm-bg" aria-hidden="true">
                <div className="rm-art">
                    <picture>
                        <source media="(max-width: 900px) and (orientation: portrait)" srcSet={`${ART}/${art}-tall.webp`} />
                        <img src={`${ART}/${art}-wide.webp`} alt="" decoding="async" />
                    </picture>
                    <i className="rm-dim" />
                </div>
            </div>
            {children}
        </div>
    );
}
