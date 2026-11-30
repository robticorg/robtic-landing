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
import Hexagons from './home/Hexagons';
import MorphTitle from './home/MorphTitle';
import Marquee from './home/Marquee';
import Orbit from './home/Orbit';

// Robtic's home: about Robtic, then its two services, each in a world of its own, told in what you can do with them.
//   hero      a honeycomb background and a title that morphs "Your Life" ⇄ "Your Community";
//   worlds    Hosting (emerald) and Discord (blurple), each one screen: a promise, three outcomes, a small live scene;
//   features  everything both can do, in two slow rows moving opposite ways;
//   account   "One account. Every Robtic service." typed by the scroll, under a half orbit of Robtic characters;
//   close     one line and the actions, into the FAQ.
// Everything shows without JavaScript; reduced motion stops the morph, the rows and the orbit.

const MORPHS = ['Your Life', 'Your Community'];
const D = '/rl/robtic/site/discord';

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

// The few honeycomb cells that glow in turn, around (not under) the title.
const LIT: Array<[number, number]> = [[3, 2], [6, 5], [9, 1], [13, 6], [17, 2], [20, 5], [24, 1], [27, 4], [31, 2], [34, 6], [2, 8], [29, 8]];

function Pill({ item: [Icon, text] }: { item: Item }) {
    return <span className="hm-pill"><Icon size={16} aria-hidden="true" />{text}</span>;
}

/** Hosting's scene: an app with its database and cache joined to it, alive. */
function HostingScene() {
    return (
        <div className="hm-scene hm-scene-h" aria-hidden="true">
            <div className="hm-node hm-node-app">
                <span className="hm-node-ic"><Boxes size={18} /></span>
                <b>my-bot</b>
                <span className="hm-live"><i />Online</span>
                <small>Node.js · deployed from GitHub</small>
            </div>
            <svg className="hm-links" viewBox="0 0 400 120" preserveAspectRatio="none">
                <path d="M200 0 C200 60 90 50 90 120" />
                <path d="M200 0 C200 60 310 50 310 120" />
            </svg>
            <div className="hm-node-row">
                <div className="hm-node"><span className="hm-node-ic"><Database size={16} /></span><b>Database</b><small>joined to my-bot</small></div>
                <div className="hm-node"><span className="hm-node-ic"><Cpu size={16} /></span><b>Cache</b><small>joined to my-bot</small></div>
            </div>
            <div className="hm-log"><span>12:04</span> Ready · connected to the database</div>
        </div>
    );
}

/** Discord's scene: a channel where the bots are already at work. */
function DiscordScene() {
    return (
        <div className="hm-scene hm-scene-d" aria-hidden="true">
            <div className="hm-chan"># general</div>
            <div className="hm-msg">
                <img src={`${D}/bot-guard.webp`} alt="" width={36} height={36} loading="lazy" />
                <div><b>Robtic Guard <em>APP</em></b><div className="hm-emb warn"><span>Raid stopped</span><p>6 scam messages removed · 1 member timed out</p></div></div>
            </div>
            <div className="hm-msg">
                <img src={`${D}/bot-system.webp`} alt="" width={36} height={36} loading="lazy" />
                <div><b>Robtic System <em>APP</em></b><div className="hm-emb"><span>Level up! 🎉</span><p>robo reached <strong>level 12</strong></p></div></div>
            </div>
            <div className="hm-msg">
                <img src={`${D}/bot-ticket.webp`} alt="" width={36} height={36} loading="lazy" />
                <div><b>Robtic Ticket <em>APP</em></b><p className="hm-btns"><i>🎫 Support</i><i>🚨 Report</i></p></div>
            </div>
        </div>
    );
}

export default function HomeLanding() {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = root.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        el.dataset.motion = 'on';
        // The hero's entrance plays once the eye loading screen has gone, so it's seen.
        // The honeycomb lights up under the pointer (a mouse only; touch has nothing to follow).
        const hero = el.querySelector<HTMLElement>('.hm-hero')!;
        let frame = 0;
        const move = (e: PointerEvent) => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const r = hero.getBoundingClientRect();
                hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
                hero.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        };
        const leave = () => { hero.style.removeProperty('--mx'); hero.style.removeProperty('--my'); };
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            hero.addEventListener('pointermove', move, { passive: true });
            hero.addEventListener('pointerleave', leave);
        }
        const stop = afterBoot(() => { el.dataset.entered = 'on'; });
        return () => { stop(); cancelAnimationFrame(frame); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); };
    }, []);

    return (
        <div className="hm" ref={root}>
            {/* ------------------------------------------------------------------------------------------- hero */}
            <section className="hm-hero" aria-labelledby="hm-title">
                <Hexagons lit={LIT} />
                <Hexagons className="hm-hex-spot" />
                <div className="hm-hero-glow" aria-hidden="true" />
                <div className="hm-hero-txt">
                    <span className="hm-eyebrow"><i aria-hidden="true" />Hosting · Discord bots · One account</span>
                    <MorphTitle id="hm-title" lead="RobTic" texts={MORPHS} />
                    <p>Hosting for your apps and bots for your server. One account for both.</p>
                    <div className="hm-ctas">
                        <HeroCta label="Create your Robtic account" href="/auth/register" signedInLabel="Choose a service" signedInHref="#services" />
                        <a className="hm-ghost" href="#services">See the services</a>
                    </div>
                </div>
                <nav className="hm-jump" aria-label="The services">
                    <a href="#hm-w-hosting" className="hm-jump-h">
                        <span className="hm-jump-ic"><Boxes size={18} aria-hidden="true" /></span>
                        <span><b>Robtic Hosting</b><small>Bots, sites and APIs, always on</small></span>
                        <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a href="#hm-w-discord" className="hm-jump-d">
                        <span className="hm-jump-ic"><Gavel size={18} aria-hidden="true" /></span>
                        <span><b>Robtic Discord</b><small>Bots that run your server for you</small></span>
                        <ArrowRight size={16} aria-hidden="true" />
                    </a>
                </nav>
            </section>

            {/* ----------------------------------------------------------------------------------------- worlds */}
            <div id="services">
                <section className="hm-world hm-w-hosting" id="hm-w-hosting" aria-labelledby="hm-hosting">
                    <div className="wrap hm-world-in">
                        <div className="hm-world-txt reveal">
                            <span className="hm-tag">Robtic Hosting</span>
                            <h2 id="hm-hosting">Run your bots, sites and APIs. Always on.</h2>
                            <ul className="hm-does">
                                {HOSTING_DOES.map(([Icon, t]) => <li key={t}><span><Icon size={18} aria-hidden="true" /></span>{t}</li>)}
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
                            <span className="hm-tag">Robtic Discord</span>
                            <h2 id="hm-discord">Everything your server needs, ready in minutes.</h2>
                            <ul className="hm-does">
                                {DISCORD_DOES.map(([Icon, t]) => <li key={t}><span><Icon size={18} aria-hidden="true" /></span>{t}</li>)}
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
