'use client';

import { useRef } from 'react';
import { Check, Database, GitBranch, Layers, Lock, RotateCw, Square } from 'lucide-react';
import { Card, Msg, step, useCards } from '../home/cards';

// What keeps an app running, in the home page's cards (home/cards.tsx): the live console big, over the server hall, and
// four small working pieces beside it.

const LOG = ['[ready] my-bot#0420 is online', '[cmd] /rank by robo', '[cmd] /ticket by patrike', '[voice] joined Lounge', '[cmd] /play by 3mar'];
const SECRETS = ['DISCORD_TOKEN', 'MONGO_URI', 'API_KEY'];

export default function Runs() {
    const root = useRef<HTMLElement>(null);
    useCards(root);
    return (
        <section className="hm-feat rn" ref={root} aria-labelledby="rh-live-title">
            <div className="wrap">
                <h2 id="rh-live-title">It runs. You’ll know if it stops.</h2>
                <div className="ft ft-hosting">
                    <Card big title="Live console" text="Start, stop and restart, type commands and read the logs as they happen.">
                        <i className="ft-isle rn-hall" />
                        <div className="ft-term rn-log">
                            <div className="rn-bar"><b><i />Running</b><span><RotateCw size={14} />Restart</span><span><Square size={13} />Stop</span></div>
                            {LOG.map((l, i) => <p key={l} className={`ft-step${i === 0 ? ' ok' : ''}`} style={step(i * 1.5)}>{l}</p>)}
                            <p><u>&gt;</u> <i className="ft-caret" /></p>
                        </div>
                    </Card>
                    <Card title="Alerts in your Discord">
                        <div className="ft-chat">
                            <Msg who="/rl/robtic/icon-128.png" name="Robtic Hosting" bot n={0}>my-bot stopped, exit code 1</Msg>
                            <Msg who="/rl/robtic/icon-128.png" name="Robtic Hosting" bot n={2.4}>my-bot is online again</Msg>
                        </div>
                    </Card>
                    <Card title="Deploy again from GitHub">
                        <div className="ft-ship">
                            <div className="ft-row"><GitBranch size={17} /><b>main</b><span>Fix reply to /ping</span></div>
                            <div className="ft-bar"><i /></div>
                            <div className="ft-swap"><span className="a">Installing</span><span className="b"><Check size={16} strokeWidth={3} />Live</span></div>
                        </div>
                    </Card>
                    <Card title="MongoDB and Redis in one click">
                        <div className="rn-dbs">
                            {[{ name: 'MongoDB', icon: <Database size={19} /> }, { name: 'Redis', icon: <Layers size={19} /> }].map(({ name, icon }) => (
                                <div key={name} className="rn-db"><span>{icon}</span><b>{name}</b><div className="ft-swap"><small className="a">Adding</small><small className="b"><Check size={14} strokeWidth={3} />Ready</small></div></div>
                            ))}
                        </div>
                    </Card>
                    <Card title="Secrets, encrypted">
                        <div className="ft-term rn-keys">
                            {SECRETS.map((k, i) => <p key={k} className="ft-step" style={step(i)}><Lock size={13} strokeWidth={2.6} />{k}<u>••••••</u></p>)}
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
