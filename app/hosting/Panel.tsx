'use client';

import { useRef } from 'react';
import { Check, FileCode2, Folder, Lock } from 'lucide-react';
import { Card, D, step, useCards } from '../home/cards';

// What one panel holds, as four wide cards (home/cards.tsx), each with the thing itself at work: the domain, the team,
// the workspace's shared memory and the files.

const TEAM = [['m-1', 'Lina', 'Owner'], ['m-2', 'Omar', 'Admin'], ['m-4', 'Yusuf', 'Member']] as const;
const APPS = [['music-bot', 256], ['shop-bot', 512], ['moderation', 256]] as const;
const FILES = [['commands', Folder], ['index.js', FileCode2], ['package.json', FileCode2]] as const;

export default function Panel() {
    const root = useRef<HTMLElement>(null);
    useCards(root);
    return (
        <section className="hm-feat pn" ref={root} aria-labelledby="rh-panel-title">
            <div className="wrap">
                <h2 id="rh-panel-title">One panel for all of it.</h2>
                <div className="pn-grid ft-hosting">
                    <Card title="Your own domain" text="A web address for every app, with HTTPS.">
                        <div className="ft-web">
                            <div className="ft-url"><span className="ft-lock"><Lock size={14} strokeWidth={2.8} /></span><span className="ft-addr">shop.example.com</span></div>
                            <div className="ft-site"><b /><i /><i /><i /></div>
                        </div>
                    </Card>
                    <Card title="Teams" text="Give each person the workspaces they need.">
                        <div className="pn-box pn-team">
                            {TEAM.map(([who, name, role], i) => (
                                <div key={who} className="ft-step" style={step(i * 1.4)}><img src={`${D}/${who}.webp`} alt="" width="40" height="40" loading="lazy" decoding="async" /><b>{name}</b><span>{role}</span></div>
                            ))}
                        </div>
                    </Card>
                    <Card title="Shared resources" text="Apps in a workspace share its memory and CPU.">
                        <div className="pn-box pn-share">
                            <div className="pn-sum"><b>Memory</b><span>1 GB shared</span></div>
                            <div className="pn-bar">{APPS.map(([name, mb], i) => <i key={name} className="ft-step" style={{ ...step(i * 1.4), flexGrow: mb }} />)}</div>
                            {APPS.map(([name, mb], i) => <p key={name} className="ft-step" style={step(i * 1.4)}><i />{name}<span>{mb} MB</span></p>)}
                        </div>
                    </Card>
                    <Card title="Files and SFTP" text="Upload whole folders, or connect over SFTP.">
                        <div className="pn-box pn-files">
                            {FILES.map(([name, Icon], i) => <p key={name} className="ft-step" style={step(i)}><Icon size={18} />{name}</p>)}
                            <div className="ft-bar"><i /></div>
                            <div className="ft-swap"><span className="a">Uploading</span><span className="b"><Check size={16} strokeWidth={3} />Uploaded</span></div>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
