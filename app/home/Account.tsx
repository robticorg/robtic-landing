'use client';

import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { Check, Fingerprint, Mail } from 'lucide-react';
import { SOCIAL_ICONS } from '@/lib/site';
import { useDoor } from './scene';

// One account: a door between the two islands of the section above, in the same painted night.
//   layers   the scene with the door shut and every light off; over it the lit scene three times, each with a wider
//            mask (the door, the bridges, the islands), so the light can run from the door outwards.
//   scroll   the four ways to sign in glide into the door, it opens, the bridges and then both islands light up, and
//            the screen goes through the door (home/scene.ts, useDoor).
// With reduced motion the door is open and everything is lit and said.

const ART = '/rl/robtic/site/hero';
const TALL = '(max-width: 900px) and (orientation: portrait)';

const Paint = ({ lit = false, className = '' }: { lit?: boolean; className?: string }) => (
    <picture className={`ac-paint ${className}`}>
        <source media={TALL} srcSet={`${ART}/gate-tall${lit ? '-lit' : ''}.webp`} />
        <img src={`${ART}/gate-wide${lit ? '-lit' : ''}.webp`} alt="" loading="lazy" decoding="async" />
    </picture>
);

const Brand = ({ name }: { name: 'github' | 'discord' }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d={SOCIAL_ICONS[name][1]} /></svg>;

const WAYS = [
    { name: 'Email', icon: <Mail size={24} aria-hidden="true" /> },
    { name: 'Passkey', icon: <Fingerprint size={25} aria-hidden="true" /> },
    { name: 'GitHub', icon: <Brand name="github" /> },
    { name: 'Discord', icon: <Brand name="discord" /> },
];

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
                        <i className="ac-door" />
                    </div>
                </div>
                <div className="ac-words">
                    <h2 id="ac-title">One account. <span>Every Robtic service.</span></h2>
                    <div className="ac-slot">
                        <ul className="ac-ways" aria-label="Ways to sign in">
                            {WAYS.map(({ name, icon }, i) => (
                                <li key={name} style={{ ['--i' as string]: i } as CSSProperties}><span>{icon}</span><b>{name}</b></li>
                            ))}
                        </ul>
                        <p className="ac-said">Sign in once and both are open to you, protected by passkeys and <span>two-factor</span> sign-in.</p>
                    </div>
                </div>
                <p className="ac-tag ac-tag-h"><Check size={16} strokeWidth={3} aria-hidden="true" />Robtic Hosting</p>
                <p className="ac-tag ac-tag-d"><Check size={16} strokeWidth={3} aria-hidden="true" />Robtic Discord</p>
            </div>
        </section>
    );
}
