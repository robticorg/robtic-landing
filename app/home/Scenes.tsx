'use client';

import { useEffect, useRef, useState } from 'react';
import { Boxes, Cpu, Database } from 'lucide-react';

// The two small scenes beside each service: a short story that plays while it's on screen, then starts again.
//   Hosting  an app deploys from GitHub, its database and cache join it, it goes online.
//   Discord  a scam link is posted and removed, a member levels up, the ticket panel waits.
// Each step only turns a class on; the CSS does the motion. Off screen it pauses; with reduced motion, or before the
// script runs, the scene shows its last step, whole and still.

const D = '/rl/robtic/site/discord';

/** The step the scene is on (`steps` = the finished scene when it isn't playing). */
function useSteps(steps: number, every: number, hold: number) {
    const ref = useRef<HTMLDivElement>(null);
    const [step, setStep] = useState(steps);
    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let timer = 0, s = 0, seen = false;
        const run = () => {
            setStep(s);
            const wait = s >= steps ? hold : every;
            timer = window.setTimeout(() => { s = s >= steps ? 0 : s + 1; if (seen) run(); }, wait);
        };
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !seen) { seen = true; s = 0; run(); }
            else if (!e.isIntersecting && seen) { seen = false; window.clearTimeout(timer); }
        }, { threshold: 0.35 });
        io.observe(el);
        return () => { io.disconnect(); window.clearTimeout(timer); };
    }, [steps, every, hold]);
    return { ref, step };
}

const on = (step: number, k: number) => (step >= k ? ' on' : '');

export function HostingScene() {
    const { ref, step } = useSteps(5, 900, 3800);
    const online = step >= 5;
    return (
        <div className="hm-scene hm-scene-h" ref={ref} aria-hidden="true">
            <div className="hm-node hm-node-app on">
                <span className="hm-node-ic"><Boxes size={18} /></span>
                <b>my-bot</b>
                <span className={`hm-live${online ? '' : ' wait'}`}><i />{online ? 'Online' : 'Deploying'}</span>
                <small>Node.js · from GitHub</small>
            </div>
            <svg className="hm-links" viewBox="0 0 400 64" preserveAspectRatio="none">
                <path className={on(step, 3).trim()} d="M200 0 C200 34 90 30 90 64" pathLength={1} />
                <path className={on(step, 4).trim()} d="M200 0 C200 34 310 30 310 64" pathLength={1} />
            </svg>
            <div className="hm-node-row">
                <div className={`hm-node hm-pop${on(step, 3)}`}><span className="hm-node-ic"><Database size={16} /></span><b>Database</b><small>joined to my-bot</small></div>
                <div className={`hm-node hm-pop${on(step, 4)}`}><span className="hm-node-ic"><Cpu size={16} /></span><b>Cache</b><small>joined to my-bot</small></div>
            </div>
            <div className="hm-log">
                <p className={`hm-line${on(step, 1)}`}><span>›</span> Cloning from GitHub</p>
                <p className={`hm-line${on(step, 2)}`}><span>›</span> Installing packages</p>
                <p className={`hm-line ok${on(step, 5)}`}><span>✓</span> Ready · connected to the database</p>
            </div>
        </div>
    );
}

export function DiscordScene() {
    const { ref, step } = useSteps(4, 1200, 3600);
    return (
        <div className="hm-scene hm-scene-d" ref={ref} aria-hidden="true">
            <div className="hm-chan"># general</div>
            <div className="hm-feed">
                <div className={`hm-msg hm-pop on${step >= 1 ? ' gone' : ''}`}>
                    <img src={`${D}/m-3.webp`} alt="" width={36} height={36} />
                    <div><b>newbie_42</b><p>free nitro 👉 <u>disc0rd-gift.xyz</u></p></div>
                </div>
                <div className={`hm-msg hm-pop${on(step, 1)}`}>
                    <img src={`${D}/bot-guard.webp`} alt="" width={36} height={36} />
                    <div><b>Robtic Guard <em>APP</em></b><div className="hm-emb warn"><span>Scam link removed</span><p>newbie_42 was timed out for 1 hour</p></div></div>
                </div>
                <div className={`hm-msg hm-pop${on(step, 2)}`}>
                    <img src={`${D}/bot-system.webp`} alt="" width={36} height={36} />
                    <div><b>Robtic System <em>APP</em></b><div className="hm-emb"><span>Level up! 🎉</span><p>robo reached <strong>level 12</strong></p></div></div>
                </div>
                <div className={`hm-msg hm-pop${on(step, 3)}`}>
                    <img src={`${D}/bot-ticket.webp`} alt="" width={36} height={36} />
                    <div><b>Robtic Ticket <em>APP</em></b><p>Need a hand? Open a ticket.</p><p className="hm-btns"><i>🎫 Support</i><i>🚨 Report</i></p></div>
                </div>
            </div>
            <div className={`hm-typing${step >= 1 && step < 4 ? ' on' : ''}`}><i /><i /><i /> <span>Robtic is typing…</span></div>
        </div>
    );
}
