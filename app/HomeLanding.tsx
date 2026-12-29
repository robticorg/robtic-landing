'use client';

import { useEffect, useRef } from 'react';
import { afterBoot } from './after-boot';
import HeroCta from './HeroCta';
import Account from './home/Account';
import Features from './home/Features';
import Hero from './home/Hero';
import Services from './home/Services';

// Robtic's home: about Robtic, then its two services and what you can do with them.
//   hero      the character behind a night city, drawn as the page loads; scrolling sends him down, clears the city and
//             brings him back holding what Robtic does (home/Hero.tsx);
//   services  one screen: a data center on the left, a Discord community on the right, the way into each between them;
//   features  what both can do, as cards with working pieces of the product (home/Features.tsx);
//   account   one door between the two islands: every way to sign in opens it, and it lights both (home/Account.tsx);
//   close     one line and the actions, into the FAQ.
// Everything shows without JavaScript; reduced motion stops the scenes and the cards.

export default function HomeLanding() {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = root.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        el.dataset.motion = 'on';
        // The hero's entrance plays once the eye loading screen has gone, so it's seen.
        const stop = afterBoot(() => { el.dataset.entered = 'on'; });
        return stop;
    }, []);

    return (
        <div className="hm" ref={root}>
            {/* ------------------------------------------------------------------------------------------- hero */}
            <Hero />

            {/* --------------------------------------------------------------------------------------- services */}
            <Services />

            {/* --------------------------------------------------------------------------------------- features */}
            <Features />

            {/* ---------------------------------------------------------------------------------------- account */}
            <Account />

            {/* ------------------------------------------------------------------------------------------ close */}
            <section className="hm-close" aria-labelledby="hm-close-title">
                <div className="hm-close-glow" aria-hidden="true" />
                <h2 id="hm-close-title">Pick a service. Start today.</h2>
                <div className="hm-ctas">
                    <HeroCta label="Create your Robtic account" href="/auth/register" signedInLabel="Choose a service" signedInHref="#services" />
                    <a className="hm-ghost" href="/hosting">Robtic Hosting</a>
                    <a className="hm-ghost" href="/discord">Robtic Discord</a>
                </div>
            </section>
        </div>
    );
}
