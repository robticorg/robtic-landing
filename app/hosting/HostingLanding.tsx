'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import HeroCta from '../HeroCta';
import { afterBoot } from '../after-boot';
import Room from '../home/Room';
import TypeOnce from '../TypeOnce';
import Bring from './Bring';
import House from './House';
import Panel from './Panel';
import Runs from './Runs';

// Robtic Hosting, in the home page's painted night.
//   house   the data center, lighting up floor by floor (House.tsx);
//   room    inside it, down to the FAQ: the server hall stays while these pass (home/Room.tsx):
//     bring   the visitor's own code (Bring.tsx);
//     runs    what keeps an app running, as cards with working pieces (Runs.tsx);
//     panel   what one panel holds, as four wide cards (Panel.tsx);
//     plans, then one line and the actions.

export interface HostingPlanCard { key: string; name: string; price: string; rows: [string, string][]; free: boolean }

export default function HostingLanding({ appHref, plans }: { appHref: string; plans: HostingPlanCard[] }) {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = root.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        el.dataset.motion = 'on';
        return afterBoot(() => { el.dataset.entered = 'on'; });
    }, []);

    return (
        <div className="rh" ref={root}>
            {/* -------------------------------------------------------------------------------------------- hero */}
            <House appHref={appHref} />

            <Room art="hall">
                <Bring />

                <Runs />

                <Panel />

                {/* ------------------------------------------------------------------------------------------- plans */}
                <section className="rh-sec rh-buy" id="plans" aria-labelledby="rh-plans-title">
                    <div className="wrap">
                        <h2 id="rh-plans-title" className="rh-h2">Start free. Grow when your bots do.</h2>
                        <div className="rh-plans">
                            {plans.map((p) => (
                                <a className={`rh-plan${p.free ? ' free' : ''}`} href={`/hosting/plans#plan-${p.key}`} key={p.key}>
                                    <b>{p.name}</b>
                                    <span className="rh-price">{p.price}</span>
                                    <ul>{p.rows.map(([l, v]) => <li key={l}><span>{l}</span><span>{v}</span></li>)}</ul>
                                    <span className="rh-pick">{p.free ? 'Start free' : `See ${p.name}`}<ArrowRight size={16} aria-hidden="true" /></span>
                                </a>
                            ))}
                        </div>
                        <a className="rh-link rh-more" href="/hosting/plans">Compare every plan <ArrowRight size={15} aria-hidden="true" /></a>
                    </div>
                </section>

                {/* ------------------------------------------------------------------------------------------- close */}
                <TypeOnce className="rh-close" id="rh-close-title" plain="Your bot is ready." em="Give it a home.">
                    <div className="rh-ctas">
                        <HeroCta label="Start hosting free" href={appHref} signedInLabel="Open Hosting" signedInHref={appHref} />
                        <a className="rh-link" href="/hosting/plans">See the plans <ArrowRight size={15} aria-hidden="true" /></a>
                    </div>
                </TypeOnce>
            </Room>
        </div>
    );
}
