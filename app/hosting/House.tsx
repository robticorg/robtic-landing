'use client';

import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import HeroCta from '../HeroCta';
import Sitter from '../Sitter';
import { useHouse } from '../home/scene';
import { art } from '@/lib/season';
import Snow from '../Snow';

// The top of the Hosting page: the data center on its island, from the same painted night as the home page.
//   layers   the painting with every light off; over it the lit painting once per floor, each cut to its floor
//            (services.css, .hs-f1 is the lowest), and the Robtic character on the roof's edge.
//   scroll   the two lowest floors are lit from the start; the others follow, then the screen goes closer and the scene
//            fades into the page (home/scene.ts, useHouse).
// With reduced motion every floor is lit.

const ART = '/rl/robtic/site/hero';
const TALL = '(max-width: 900px) and (orientation: portrait)';
const FLOORS = [1, 2, 3, 4, 5];

const Paint = ({ lit = false, className = '' }: { lit?: boolean; className?: string }) => (
    <picture className={`hs-paint ${className}`}>
        <source media={TALL} srcSet={art(`${ART}/house-tall${lit ? '-lit' : ''}.webp`)} />
        <img src={art(`${ART}/house-wide${lit ? '-lit' : ''}.webp`)} alt="" fetchPriority={lit ? 'auto' : 'high'} />
    </picture>
);

export default function House({ appHref }: { appHref: string }) {
    const root = useRef<HTMLElement>(null);
    useHouse(root);
    return (
        <section className="hs" ref={root} aria-labelledby="rh-title">
            <div className="hs-pin">
                <div className="hs-scene" aria-hidden="true">
                    <div className="hs-stage">
                        <Paint />
                        {FLOORS.map((n) => <Paint key={n} lit className={`hs-lit hs-f${n}`} />)}
                        <div className="hs-roof"><Sitter /></div>
                    </div>
                    <Snow />
                </div>
                <div className="hs-words">
                    <h1 id="rh-title">Hosting for Discord bots and the apps around them.</h1>
                    <p>Upload your code or bring it from GitHub, press Start, and it’s online. Your first month is free.</p>
                    <div className="hs-go">
                        <HeroCta label="Start hosting free" href={appHref} signedInLabel="Open Hosting" signedInHref={appHref} />
                        <a className="rh-link" href="/hosting/plans">See the plans <ArrowRight size={15} aria-hidden="true" /></a>
                    </div>
                </div>
            </div>
        </section>
    );
}
