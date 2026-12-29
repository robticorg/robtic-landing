'use client';

import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { DISCORD_STEPS } from '@/lib/services';
import { Card, D, step, useCards } from '../home/cards';
import { DiscordMark } from './Add';

// From nothing to a running bot, as four wide cards (home/cards.tsx), each with its screen. The words are the ones the
// page also marks up as a HowTo (lib/services.ts).

const SERVERS = ['community', 'guard', 'shop', 'log'];

const SCREENS: readonly ReactNode[] = [
    <div key="in" className="pn-box ds-in"><DiscordMark size={38} /><span className="dt-btn">Continue with Discord</span></div>,
    <div key="on" className="pn-box ds-on"><p><i><Check size={14} strokeWidth={3.4} className="ft-step" style={step(1.4)} /></i>I agree to the Terms</p><span className="dt-btn">Turn on</span></div>,
    <div key="pick" className="pn-box ds-pick">{SERVERS.map((s, i) => <img key={s} className="ft-step" style={step(i * 0.6)} src={`${D}/server-${s}.webp`} alt="" width="64" height="64" loading="lazy" decoding="async" />)}</div>,
    <div key="add" className="pn-box ds-add">
        {[['system', 'Robtic System'], ['ticket', 'Robtic Ticket']].map(([key, name]) => (
            <div key={key}><img src={`${D}/bot-${key}.webp`} alt="" width="40" height="40" loading="lazy" decoding="async" /><b>{name}</b><span className="ft-swap"><small className="a">Add</small><small className="b"><Check size={14} strokeWidth={3} />Added</small></span></div>
        ))}
    </div>,
];

export default function Steps() {
    const root = useRef<HTMLElement>(null);
    useCards(root);
    return (
        <section className="hm-feat pn ds" ref={root} aria-labelledby="dl-steps-title">
            <div className="wrap">
                <h2 id="dl-steps-title">Running in four steps.</h2>
                <div className="pn-grid ft-discord">
                    {DISCORD_STEPS.map((s, i) => <Card key={s.title} title={`${i + 1}. ${s.title}`} text={s.text}>{SCREENS[i]}</Card>)}
                </div>
            </div>
        </section>
    );
}
