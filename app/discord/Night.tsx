'use client';

import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useNight } from '../home/scene';
import { art } from '@/lib/season';
import Snow from '../Snow';

// One night behind the whole Discord page: the sky of the opening stays on the screen from the first frame to the last line,
// quieter behind the sections, and the city comes up again around the last line (home/scene.ts, useNight).

const ART = '/rl/robtic/site/hero';

/** One painted layer; hidden while the page loads, then it comes in with the character (html[data-intro]). */
export function Layer({ name, size, late }: { name: 'sky' | 'city'; size: readonly [number, number, number, number]; late?: boolean }) {
    return (
        <picture className={`hh-layer hh-${name}`} aria-hidden="true">
            <source media="(orientation: portrait)" srcSet={art(`${ART}/${name}-tall.webp`)} width={size[2]} height={size[3]} />
            <img src={art(`${ART}/${name}-wide.webp`)} alt="" width={size[0]} height={size[1]} fetchPriority={late ? undefined : 'high'} />
        </picture>
    );
}
export const CITY = [2560, 1448, 1080, 1910] as const;

export default function Night({ children }: { children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null);
    useNight(root);
    return (
        <div className="rm nt" ref={root}>
            <div className="rm-bg" aria-hidden="true">
                <div className="nt-art">
                    <div className="nt-sky"><Layer name="sky" size={[1920, 1086, 900, 1592]} /></div>
                    <div className="nt-city"><Layer name="city" size={CITY} late /></div>
                    <Snow />
                </div>
            </div>
            {children}
        </div>
    );
}
