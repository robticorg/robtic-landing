'use client';

import { useEffect, useState } from 'react';
import { Archive, ArrowLeftRight, Bot, Boxes, Database, FolderUp, Globe2, Users } from 'lucide-react';
import { CODE } from './code';

// The panel itself: the workspace, the console, the editor and the databases, drawn as the panel draws them, and under
// it what else every workspace has.

const PANEL_TABS = ['Workspaces', 'Console', 'Editor', 'Databases'] as const;
type PanelTab = (typeof PANEL_TABS)[number];

const ALSO = [
    { icon: Globe2, title: 'Your own domain', text: 'A web address for every app, with HTTPS.' },
    { icon: Users, title: 'Teams', text: 'Give each person the workspaces they need.' },
    { icon: Boxes, title: 'Shared resources', text: 'Apps in a workspace share its memory and CPU.' },
    { icon: FolderUp, title: 'Files and SFTP', text: 'Upload whole folders, or connect over SFTP.' },
];

function WinBar({ title }: { title: string }) {
    return <div className="rh-win" aria-hidden="true"><i /><i /><i /><span>{title}</span></div>;
}

/* The Workspaces tab: a live workspace, the way the panel draws it. Apps are cards on a dotted canvas, linked to their
   backups, database and SFTP; running apps tick their CPU and memory, and moderation starts while you watch. */
type AppState = 'Running' | 'Starting…' | 'Stopped';
const APPS: { name: string; kind: string; mem: number }[] = [
    { name: 'music-bot', kind: 'Node.js Discord bot', mem: 256 },
    { name: 'shop-bot', kind: 'Python Discord bot', mem: 512 },
    { name: 'moderation', kind: 'Node.js Discord bot', mem: 256 },
];
const NODES = [
    { icon: Archive, title: 'Backups', sub: 'music-bot · 3 kept' },
    { icon: Database, title: 'MongoDB', sub: 'shop-bot · 48 MB' },
    { icon: ArrowLeftRight, title: 'SFTP', sub: 'moderation' },
];
function Workspace() {
    const [state, setState] = useState<AppState[]>(['Running', 'Running', 'Stopped']);
    const [load, setLoad] = useState<number[]>([22, 9, 0]);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setState(['Running', 'Running', 'Running']); setLoad([22, 9, 14]); return; }
        const a = window.setTimeout(() => setState((s) => [s[0]!, s[1]!, 'Starting…']), 1400);
        const b = window.setTimeout(() => setState((s) => [s[0]!, s[1]!, 'Running']), 3000);
        const t = window.setInterval(() => setLoad((l) => l.map((v) => Math.max(4, Math.min(64, Math.round(v + (Math.random() - 0.5) * 12))))), 1100);
        return () => { window.clearTimeout(a); window.clearTimeout(b); window.clearInterval(t); };
    }, []);
    const running = state.filter((x) => x === 'Running').length;
    return (
        <div className="rh-ws">
            <div className="rh-ws-head">
                <img src="/rl/robtic/icon-128.png" alt="" width={30} height={30} />
                <div><small>Workspaces</small><b>Robtic Bots</b></div>
                <span className="rh-ws-sum">{`${APPS.length} apps · ${running} running`}</span>
                <span className="rh-ws-new">+ New app</span>
            </div>
            <div className="rh-ws-canvas">
                <svg className="rh-ws-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M14 44 C14 58 12 62 12 72" /><path d="M41 44 C41 58 40 62 40 72" /><path d="M68 44 C68 58 70 62 70 72" />
                </svg>
                <div className="rh-ws-apps">
                    {APPS.map((a, i) => {
                        const st = state[i]!;
                        const on = st === 'Running';
                        const cpu = on ? load[i]! : 0;
                        const ram = on ? Math.round(a.mem * (cpu / 100 + 0.3)) : 0;
                        return (
                            <div key={a.name} className={`rh-app${on ? ' on' : st === 'Stopped' ? ' off' : ' busy'}`}>
                                <div className="rh-app-top"><Bot size={18} aria-hidden="true" /><b>{a.name}</b><span className="rh-app-st"><i />{st}</span></div>
                                <div className="rh-app-meters">
                                    <span>CPU</span><em><i style={{ width: `${cpu}%` }} /></em><small>{on ? `${cpu}%` : '–'}</small>
                                    <span>RAM</span><em><i style={{ width: `${on ? Math.round((ram / a.mem) * 100) : 0}%` }} /></em><small>{on ? `${ram} MB` : '–'}</small>
                                </div>
                                <div className="rh-app-foot"><span>{a.kind}</span><span>{`${a.mem} MB`}</span></div>
                            </div>
                        );
                    })}
                    <div className="rh-app rh-app-add"><span>+</span>New app</div>
                </div>
                <div className="rh-ws-nodes">
                    {NODES.map(({ icon: Icon, title, sub }) => <div key={title} className="rh-node"><Icon size={26} aria-hidden="true" /><b>{title}</b><small>{sub}</small></div>)}
                </div>
            </div>
        </div>
    );
}

export default function Panel() {
    const [tab, setTab] = useState<PanelTab>('Workspaces');
    return (
        <section className="rh-sec rh-one" aria-labelledby="rh-panel-title">
            <div className="wrap">
                <h2 id="rh-panel-title" className="rh-h2">One panel for all of it.</h2>
                <div className="rh-ptabs" role="tablist" aria-label="Panel">
                    {PANEL_TABS.map((t) => (
                        <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>
                    ))}
                </div>
                <div className="rh-panel">
                    <WinBar title="robtic.org/hosting/dashboard" />
                    <div className="rh-panel-body" key={tab}>
                        {tab === 'Workspaces' ? (
                            <Workspace />
                        ) : tab === 'Console' ? (
                            <pre className="rh-pconsole">
                                <span className="dim">[robtic] starting index.js</span>{'\n'}
                                <span className="dim">Logging in to Discord…</span>{'\n'}
                                <span className="ok">● music-bot#1182 is online in 5 servers</span>{'\n'}
                                <span>[voice] joined Lounge · queue 3 songs</span>{'\n'}
                                <span>[cmd] /play lofi beats by 3mar</span>{'\n'}
                                <span className="caret"><b>›</b> </span>
                            </pre>
                        ) : tab === 'Editor' ? (
                            <div className="rh-peditor">
                                <div className="rh-files"><b>Files</b><span className="on">index.js</span><span>package.json</span><span>commands/</span><span>.env → secrets</span></div>
                                <pre className="rh-src">
                                    {CODE['discord.js']!.lines.map((line, i) => <span key={i}><em>{i + 1}</em>{line}{'\n'}</span>)}
                                </pre>
                            </div>
                        ) : (
                            <div className="rh-pdb">
                                {[['MongoDB', 'shop-bot', '3 collections · 48 MB'], ['Redis', 'music-bot', 'cache · 1.2k keys'], ['MongoDB', 'moderation', '5 collections · 112 MB']].map(([kind, app, size]) => (
                                    <div key={app} className="rh-dbrow"><Database size={18} aria-hidden="true" /><b>{kind}</b><span>{app}</span><small>{size}</small><i>Connected</i></div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <ul className="rh-also">
                    {ALSO.map(({ icon: Icon, title, text }) => (
                        <li key={title}><Icon size={22} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
