'use client';

import { useRef } from 'react';
import { useDoor } from './scene';
import { art } from '@/lib/season';
import Snow from '../Snow';

// One account: a door between the two islands of the section above, in the same painted night.
//   layers   the scene with the door shut and every light off; over it the lit scene three times, each with a wider
//            mask (the door, the bridges, the islands), so the light can run from the door outwards.
//   scroll   the door opens, the bridges and then both islands light up, and the screen goes through the door
//            (home/scene.ts, useDoor).
// With reduced motion the door is open and everything is lit.

const ART = '/rl/robtic/site/hero';
const TALL = '(max-width: 900px) and (orientation: portrait)';

const Paint = ({ lit = false, className = '' }: { lit?: boolean; className?: string }) => (
    <picture className={`ac-paint ${className}`}>
        <source media={TALL} srcSet={art(`${ART}/gate-tall${lit ? '-lit' : ''}.webp`)} />
        <img src={art(`${ART}/gate-wide${lit ? '-lit' : ''}.webp`)} alt="" loading="lazy" decoding="async" />
    </picture>
);

export default function Account() {
    const root = useRef<HTMLElement>(null);
    useDoor(root);
    return (
        <section className="ac" ref={root} aria-labelledby="ac-title">
            <div className="ac-pin">
                <div className="ac-scene" aria-hidden="true">
                    <div className="ac-stage">
                        <Paint />
                        <Paint lit className="ac-lit ac-l1" />
                        <Paint lit className="ac-lit ac-l2" />
                        <Paint lit className="ac-lit ac-l3" />
                        <i className="ac-glow" />
                    </div>
                    <Snow />
                </div>
                <div className="ac-words">
                    <h2 id="ac-title">One account. <span>Every Robtic service.</span></h2>
                    <p className="ac-said">Sign in once and both are open to you, protected by passkeys and <span>two-factor</span> sign-in.</p>
                </div>
            </div>
        </section>
    );
}
