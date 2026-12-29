'use client';

import { useRef } from 'react';
import { Check, Database, GitBranch, Globe, Lock, ShoppingBag } from 'lucide-react';
import { Card, D, Msg, step, useCards } from './cards';

// What both services do, as cards (home/cards.tsx): one big card and four small ones each, every small one with a
// working piece of the product.

const BOTS = ['system', 'staff', 'ticket', 'guard', 'music'];

export default function Features() {
    const root = useRef<HTMLElement>(null);

    useCards(root);

    return (
        <section className="hm-feat" ref={root} aria-labelledby="hm-feat-title">
            <div className="wrap">
                <h2 id="hm-feat-title">Everything you need, nothing you don&apos;t.</h2>

                <div className="ft ft-hosting">
                    <Card href="/hosting" title="Robtic Hosting" text="Your bots, sites and data, side by side on one canvas.">
                        <i className="ft-isle" />
                        <div className="ft-map">
                            <svg viewBox="0 0 400 260" preserveAspectRatio="none">
                                {['M100 60 V130 H200 V200', 'M300 60 V130 H200 V200'].map((d) => <g key={d}><path d={d} /><path className="p" pathLength={100} d={d} /></g>)}
                            </svg>
                            <div className="ft-node ft-n1"><span><ShoppingBag size={19} /></span><b>Shop bot</b><small><i />Online</small></div>
                            <div className="ft-node ft-n2"><span><Globe size={19} /></span><b>Website</b><small><i />Online</small></div>
                            <div className="ft-node ft-n3"><span><Database size={19} /></span><b>Database</b><small><i />Online</small></div>
                        </div>
                    </Card>
                    <Card title="Ship straight from GitHub">
                        <div className="ft-ship">
                            <div className="ft-row"><GitBranch size={17} /><b>main</b><span>Add dark mode</span></div>
                            <div className="ft-bar"><i /></div>
                            <div className="ft-swap"><span className="a">Building</span><span className="b"><Check size={16} strokeWidth={3} />Live</span></div>
                        </div>
                    </Card>
                    <Card title="A live console in the browser">
                        <div className="ft-term">
                            <p className="ft-step" style={step(0)}><u>$</u> npm start</p>
                            <p className="ft-step" style={step(1)}>Connecting to Discord</p>
                            <p className="ft-step" style={step(2)}>Database ready</p>
                            <p className="ft-step ok" style={step(3)}>Logged in as Shop bot</p>
                            <p><u>&gt;</u> <i className="ft-caret" /></p>
                        </div>
                    </Card>
                    <Card title="Edit your code on the page">
                        <div className="ft-term ft-code">
                            <p><s>1</s><i>bot</i>.<em>on</em>(<q>&apos;join&apos;</q>, (m) =&gt;</p>
                            <p><s>2</s>{'  '}m.<em>send</em>(</p>
                            <p><s>3</s><span className="ft-typed">{'    '}<q>&apos;Welcome in!&apos;</q></span></p>
                            <p><s>4</s>{'  '}));</p>
                            <b className="ft-saved"><Check size={14} strokeWidth={3} />Saved</b>
                        </div>
                    </Card>
                    <Card title="Your own domain, secured">
                        <div className="ft-web">
                            <div className="ft-url"><span className="ft-lock"><Lock size={14} strokeWidth={2.8} /></span><span className="ft-addr">shop.example.com</span></div>
                            <div className="ft-site"><b /><i /><i /><i /></div>
                        </div>
                    </Card>
                </div>

                <div className="ft ft-discord">
                    <Card href="/discord" title="Robtic Discord" text="One dashboard for every bot in your server.">
                        <i className="ft-isle" />
                        <div className="ft-dash"><img src="/rl/robtic/site/discord-home.webp" alt="" width="1600" height="1000" loading="lazy" decoding="async" /></div>
                        <div className="ft-bots">{BOTS.map((b, i) => <img key={b} style={step(i)} src={`${D}/bot-${b}.webp`} alt="" width="52" height="52" loading="lazy" decoding="async" />)}</div>
                    </Card>
                    <Card title="Stop raids before anyone notices">
                        <div className="ft-chat">
                            <Msg who="m-3" name="free gifts" n={0} className="ft-bad">Claim now: <u>free-gift.example</u></Msg>
                            <Msg who="bot-guard" name="Robtic Guard" bot n={2.4}>Link removed. Member banned.</Msg>
                        </div>
                    </Card>
                    <Card title="Welcome every new member">
                        <div className="ft-hello ft-step" style={step(0)}>
                            <img src={`${D}/m-1.webp`} alt="" width="76" height="76" loading="lazy" decoding="async" />
                            <b>Welcome, Lina</b>
                            <span>Member 1,204</span>
                        </div>
                    </Card>
                    <Card title="Levels, points and streaks">
                        <div className="ft-level">
                            <div className="ft-who"><img src={`${D}/m-2.webp`} alt="" width="48" height="48" loading="lazy" decoding="async" /><div><b>Omar</b><small>2,480 points</small></div><strong><small>Level</small><span className="ft-swap"><span className="a">12</span><span className="b">13</span></span></strong></div>
                            <div className="ft-bar"><i /></div>
                            <div className="ft-days">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="ft-step" style={step(i * 0.4)}>{d}</span>)}</div>
                        </div>
                    </Card>
                    <Card title="Replies that answer for you">
                        <div className="ft-chat">
                            <Msg who="m-4" name="Yusuf" n={0}>How do I get help?</Msg>
                            <Msg who="bot-system" name="Robtic System" bot n={2.4}>Open a ticket in <u>#support</u></Msg>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
