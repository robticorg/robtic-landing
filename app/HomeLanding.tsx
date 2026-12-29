'use client';

import { useEffect, useRef } from 'react';
import { Globe2, KeyRound, Layers, ShieldCheck } from 'lucide-react';
import { afterBoot } from './after-boot';
import HeroCta from './HeroCta';
import TypeOnce from './TypeOnce';
import Features from './home/Features';
import Hero from './home/Hero';
import Orbit from './home/Orbit';
import Services from './home/Services';

// Robtic's home: about Robtic, then its two services and what you can do with them.
//   hero      the character behind a night city, drawn as the page loads; scrolling sends him down, clears the city and
//             brings him back holding what Robtic does (home/Hero.tsx);
//   services  one screen: a data center on the left, a Discord community on the right, the way into each between them;
//   features  what both can do, as cards with working pieces of the product (home/Features.tsx);
//   account   "One account. Every Robtic service." typed by the scroll, under a half orbit of Robtic characters;
//   close     one line and the actions, into the FAQ.
// Everything shows without JavaScript; reduced motion stops the scenes, the cards and the orbit.

const ACCOUNT_POINTS = [
    { icon: KeyRound, t: 'Sign in your way', d: 'Email, a passkey, GitHub or Discord.' },
    { icon: Layers, t: 'You choose', d: 'A service starts only when you start it.' },
    { icon: Globe2, t: 'In the browser', d: 'Nothing to install, on desktop or phone.' },
    { icon: ShieldCheck, t: 'Secure', d: 'Two-factor, passkeys and your devices list.' },
];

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
            <TypeOnce className="hm-acc" id="hm-acc-title" plain="One account." em="Every Robtic service.">
                <Orbit />
                <ul className="hm-points">
                    {ACCOUNT_POINTS.map(({ icon: Icon, t, d }) => (
                        <li key={t}>
                            <span className="hm-pt-ic"><Icon size={18} aria-hidden="true" /></span>
                            <b>{t}</b>
                            <span>{d}</span>
                        </li>
                    ))}
                </ul>
            </TypeOnce>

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
