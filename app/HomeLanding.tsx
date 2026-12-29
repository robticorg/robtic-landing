'use client';

import { useEffect, useRef } from 'react';
import {
    ArrowRight, Bell, Boxes, CalendarClock, Cpu, Database, GitBranch, Globe, KeyRound, Layers, Lock, Music, Gavel,
    ShieldCheck, Sparkles, Terminal, Ticket, Trophy, UserCog, Users, Wand2, ScrollText, MessageSquareReply, Languages, Globe2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { afterBoot } from './after-boot';
import HeroCta from './HeroCta';
import TypeOnce from './TypeOnce';
import Brand from './home/Brand';
import Hero from './home/Hero';
import Marquee from './home/Marquee';
import Orbit from './home/Orbit';
import { DiscordScene, HostingScene } from './home/Scenes';

// Robtic's home: about Robtic, then its two services, each in a world of its own, told in what you can do with them.
//   hero      the character behind a night city, drawn as the page loads (home/Hero.tsx);
//   brand     one line from his fingertip draws an app, a server and a team (home/Brand.tsx);
//   worlds    Hosting (emerald) and Discord (blurple), each one screen: a promise, three outcomes, a small live scene;
//   features  everything both can do, in two slow rows moving opposite ways;
//   account   "One account. Every Robtic service." typed by the scroll, under a half orbit of Robtic characters;
//   close     one line and the actions, into the FAQ.
// Everything shows without JavaScript; reduced motion stops the morph, the rows and the orbit.


type Item = readonly [LucideIcon, string];

const HOSTING_DOES: Item[] = [
    [Database, 'Install your data directly with your app'],
    [GitBranch, 'Deploy from GitHub in one click'],
    [Bell, 'Get told on Discord when something breaks'],
];
const DISCORD_DOES: Item[] = [
    [Gavel, 'Full moderation system to control your community'],
    [Trophy, 'Levels and rewards that keep members active'],
    [Ticket, 'Tickets and support that stay organised'],
];

const HOSTING_ALL: Item[] = [
    [Boxes, 'Bots, sites and APIs on one canvas'],
    [Database, 'Your data, right beside your app'],
    [GitBranch, 'Ship straight from GitHub'],
    [Terminal, 'A live console in the browser'],
    [Wand2, 'Edit your code without leaving the page'],
    [CalendarClock, 'Backups on a schedule'],
    [Globe, 'Your own domain, secured'],
    [Lock, 'Secrets kept encrypted'],
    [Users, 'Build together as a team'],
    [Cpu, 'Resources shared the way you choose'],
];
const DISCORD_ALL: Item[] = [
    [ShieldCheck, 'Stop raids before anyone notices'],
    [Trophy, 'Levels, points and streaks'],
    [Ticket, 'Ticket panels you design'],
    [UserCog, 'Ranks and promotions for your staff'],
    [ScrollText, 'Every change in your server, logged'],
    [MessageSquareReply, 'Replies that answer for you'],
    [Music, 'Music that stays in your voice channels'],
    [Sparkles, 'Welcome every new member'],
    [Languages, 'In English and Arabic'],
    [Layers, 'One dashboard for every bot'],
];

const ACCOUNT_POINTS = [
    { icon: KeyRound, t: 'Sign in your way', d: 'Email, a passkey, GitHub or Discord.' },
    { icon: Layers, t: 'You choose', d: 'A service starts only when you start it.' },
    { icon: Globe2, t: 'In the browser', d: 'Nothing to install, on desktop or phone.' },
    { icon: ShieldCheck, t: 'Secure', d: 'Two-factor, passkeys and your devices list.' },
];


function Pill({ item: [Icon, text] }: { item: Item }) {
    return <span className="hm-pill"><Icon size={16} aria-hidden="true" />{text}</span>;
}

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

            {/* ------------------------------------------------------------------------------------------ brand */}
            <Brand />

            {/* ----------------------------------------------------------------------------------------- worlds */}
            <div id="services">
                <section className="hm-world hm-w-hosting" id="hm-w-hosting" aria-labelledby="hm-hosting">
                    <div className="wrap hm-world-in">
                        <div className="hm-world-txt reveal">
                            <h2 id="hm-hosting">Run your bots, sites and APIs. Always on.</h2>
                            <ul className="hm-does">
                                {HOSTING_DOES.map(([Icon, t], i) => <li key={t} style={{ ['--k' as string]: i }}><span><Icon size={18} aria-hidden="true" /></span>{t}</li>)}
                            </ul>
                            <div className="hm-links-row">
                                <a className="hm-solid" href="/hosting">Explore Hosting <ArrowRight size={16} aria-hidden="true" /></a>
                                <span className="hm-note">Free for your first month</span>
                            </div>
                        </div>
                        <div className="reveal"><HostingScene /></div>
                    </div>
                </section>

                <section className="hm-world hm-w-discord" id="hm-w-discord" aria-labelledby="hm-discord">
                    <div className="wrap hm-world-in">
                        <div className="hm-world-txt reveal">
                            <h2 id="hm-discord">Everything your server needs, ready in minutes.</h2>
                            <ul className="hm-does">
                                {DISCORD_DOES.map(([Icon, t], i) => <li key={t} style={{ ['--k' as string]: i }}><span><Icon size={18} aria-hidden="true" /></span>{t}</li>)}
                            </ul>
                            <div className="hm-links-row">
                                <a className="hm-solid" href="/discord">Explore Discord <ArrowRight size={16} aria-hidden="true" /></a>
                            </div>
                        </div>
                        <div className="reveal"><DiscordScene /></div>
                    </div>
                </section>
            </div>

            {/* --------------------------------------------------------------------------------------- features */}
            <section className="hm-feat" aria-labelledby="hm-feat-title">
                <div className="wrap reveal">
                    <h2 id="hm-feat-title">Everything you need, nothing you don&apos;t.</h2>
                </div>
                <div className="hm-feat-rows">
                    <Marquee label="What Robtic Hosting does" seconds={60}>{HOSTING_ALL.map((it) => <Pill key={it[1]} item={it} />)}</Marquee>
                    <Marquee label="What Robtic Discord does" seconds={60} reverse>{DISCORD_ALL.map((it) => <Pill key={it[1]} item={it} />)}</Marquee>
                </div>
            </section>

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
