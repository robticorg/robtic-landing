'use client';

import { useRef } from 'react';
import { FileText } from 'lucide-react';
import { Card, D, step, useCards } from '../home/cards';

// Where the bots are set up, in the home page's cards (home/cards.tsx): the dashboard big, and four things it does.

const TOP = [['m-5', 'Sara', 'Level 31'], ['m-2', 'Omar', 'Level 28'], ['m-1', 'Lina', 'Level 24']] as const;

export default function Dashboard() {
    const root = useRef<HTMLElement>(null);
    useCards(root);
    return (
        <section className="hm-feat dd" ref={root} aria-labelledby="dd-title">
            <div className="wrap">
                <h2 id="dd-title">Set them all up in one place.</h2>
                <div className="ft ft-discord">
                    <Card big title="One dashboard" text="Every bot and every setting. Changes apply straight away.">
                        <div className="ft-dash"><img src="/rl/robtic/site/discord-home.webp" alt="" width="1600" height="1000" loading="lazy" decoding="async" /></div>
                    </Card>
                    <Card title="In English or Arabic">
                        <div className="dd-say">
                            <p className="ft-step" style={step(0)}>Welcome to the server</p>
                            <p className="ft-step" style={step(2.4)} lang="ar" dir="rtl">أهلًا بك في السيرفر</p>
                        </div>
                    </Card>
                    <Card title="Your server’s own name and picture">
                        <div className="pn-box dd-own">
                            <div className="ft-swap">
                                <span className="a"><img src={`${D}/bot-system.webp`} alt="" width="54" height="54" loading="lazy" decoding="async" />Robtic System</span>
                                <span className="b"><img src={`${D}/server-community.webp`} alt="" width="54" height="54" loading="lazy" decoding="async" />Moon Bot</span>
                            </div>
                        </div>
                    </Card>
                    <Card title="Leaderboards your members climb">
                        <div className="pn-box pn-team">
                            {TOP.map(([who, name, level], i) => <div key={who} className="ft-step" style={step(i)}><img src={`${D}/${who}.webp`} alt="" width="40" height="40" loading="lazy" decoding="async" /><b>{name}</b><span>{level}</span></div>)}
                        </div>
                    </Card>
                    <Card title="A transcript of every ticket">
                        <div className="pn-box dd-doc">
                            <p><FileText size={19} />ticket-48</p>
                            {[92, 70, 84, 46].map((w, i) => <i key={w} className="ft-step" style={{ ...step(i * 0.8), width: `${w}%` }} />)}
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
