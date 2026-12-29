'use client';

import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useIslands } from './scene';
import { art } from '@/lib/season';
import Snow from '../Snow';

// The top of the home page: Robtic's two services in one painted night, the data center's island on the left, the Discord town's on the right, one
// line and the two ways in under the same moon.
//   layers   the sky with the moon, the words, then the islands and the clouds as their own cut-out picture, so the words
//            go down behind them. Pointing at a button lights its island (services.css, .sv).
//   scroll   the screen stays while the words sink, then the scene fades (home/scene.ts, useIslands).

const ART = '/rl/robtic/site/hero';
const TALL = '(max-width: 900px) and (orientation: portrait)';

const Paint = ({ name, end = '', className }: { name: string; end?: string; className: string }) => (
    <picture className={className}>
        <source media={TALL} srcSet={art(`${ART}/${name}-tall${end}.webp`)} />
        <img src={art(`${ART}/${name}-wide${end}.webp`)} alt="" fetchPriority="high" />
    </picture>
);

export default function Services() {
    const root = useRef<HTMLElement>(null);
    useIslands(root);
    return (
        <section className="sv" ref={root} aria-labelledby="sv-title">
            <i className="sv-here" id="services" />
            <div className="sv-pin">
                <div className="sv-sky" aria-hidden="true"><Paint name="isles-sky" className="sv-paint" /></div>
                <div className="sv-words">
                    <div className="sv-mid">
                        <h1 id="sv-title">Host your apps. <span>Run your Discord.</span></h1>
                        <div className="sv-go">
                            <a className="hm-solid sv-h" href="/hosting">Explore Hosting <ArrowRight size={17} aria-hidden="true" /></a>
                            <a className="hm-solid sv-d" href="/discord">Explore Discord <ArrowRight size={17} aria-hidden="true" /></a>
                        </div>
                    </div>
                </div>
                <div className="sv-isles" aria-hidden="true">
                    <Paint name="isles" className="sv-paint" />
                    <i className="sv-clouds" />
                    <Paint name="isles" className="sv-paint sv-dim sv-left" />
                    <Paint name="isles" className="sv-paint sv-dim sv-right" />
                    <Paint name="isles" end="-lit" className="sv-paint sv-lit sv-left" />
                    <Paint name="isles" end="-lit" className="sv-paint sv-lit sv-right" />
                </div>
                <Snow />
            </div>
        </section>
    );
}
