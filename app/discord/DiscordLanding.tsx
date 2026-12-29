'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { afterBoot } from '../after-boot';
import Room from '../home/Room';
import TypeOnce from '../TypeOnce';
import Add from './Add';
import Dashboard from './Dashboard';
import Hero from './Hero';
import Steps from './Steps';
import Talk from './Talk';

// Robtic Discord, in the home page's painted night.
//   hero    the character, drawn as the page loads, behind the city; he comes back holding what the bots do (Hero.tsx);
//   room    the square of the Discord town, down to the FAQ: it stays while these pass (home/Room.tsx):
//     talk       five bots at work in their channels (Talk.tsx);
//     dashboard  where they are set up, as cards (Dashboard.tsx);
//     steps      from nothing to a running bot (Steps.tsx);
//     then one line and the action.

export default function DiscordLanding({ addHref }: { addHref: string }) {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = root.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        el.dataset.motion = 'on';
        return afterBoot(() => { el.dataset.entered = 'on'; });
    }, []);

    return (
        <div className="rh dl" ref={root}>
            <Hero addHref={addHref} />
            <Room art="square">
                <Talk />
                <Dashboard />
                <Steps />
                <TypeOnce className="rh-close" id="dl-close-title" plain="Set it up once." em="Your bots handle the rest.">
                    <div className="rh-ctas">
                        <Add href={addHref} />
                        <a className="rh-link" href="/discord/commands">See every command <ArrowRight size={15} aria-hidden="true" /></a>
                    </div>
                </TypeOnce>
            </Room>
        </div>
    );
}
