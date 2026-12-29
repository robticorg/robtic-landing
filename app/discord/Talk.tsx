'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { ListMusic, Pause, ShieldCheck, SkipForward, Ticket } from 'lucide-react';
import { D, Msg, step } from '../home/cards';

// The first thing after the opening: one server, five channels, and in each one a Robtic bot at its work. The bots are
// clicked, never timed; a channel's messages come in once when it opens.

const TOP = [['m-1', 'Lina', '420'], ['m-4', 'Yusuf', '340'], ['m-2', 'Omar', '215']] as const;

const BOTS: ReadonlyArray<{ key: string; name: string; channel: string; does: string; talk: ReactNode }> = [
    {
        key: 'system', name: 'System', channel: 'general', does: 'Levels, streaks and welcomes',
        talk: (
            <>
                <Msg who="m-2" name="Omar" n={0}>Good evening everyone</Msg>
                <Msg who="bot-system" name="Robtic System" bot n={1.6}>Omar reached a new level.</Msg>
                <div className="dt-embed ft-step" style={step(2.4)}>
                    <div className="dt-line"><img src={`${D}/m-2.webp`} alt="" width="44" height="44" /><b>Omar</b><span>Level 13</span></div>
                    <div className="dt-bar"><i style={{ width: '38%' }} /></div>
                    <p>2,480 points, 7 days in a row</p>
                </div>
            </>
        ),
    },
    {
        key: 'staff', name: 'Staff', channel: 'staff-room', does: 'Ranks, points and warnings',
        talk: (
            <>
                <Msg who="m-1" name="Lina" n={0}>/lead</Msg>
                <Msg who="bot-staff" name="Robtic Staff" bot n={1.6}>Staff points this week</Msg>
                <div className="dt-embed ft-step" style={step(2.4)}>
                    {TOP.map(([who, name, points]) => <div key={who} className="dt-line"><img src={`${D}/${who}.webp`} alt="" width="36" height="36" /><b>{name}</b><span>{points}</span></div>)}
                </div>
            </>
        ),
    },
    {
        key: 'ticket', name: 'Ticket', channel: 'support', does: 'Private help, with a transcript',
        talk: (
            <>
                <Msg who="bot-ticket" name="Robtic Ticket" bot n={0}>Need help? Open a ticket and our team will answer.</Msg>
                <div className="dt-embed ft-step" style={step(0.8)}><span className="dt-btn"><Ticket size={17} />Open a ticket</span></div>
                <Msg who="bot-ticket" name="Robtic Ticket" bot n={2.6}>Ticket 48 is ready, Yusuf. Only you and the staff can see <u>#ticket-48</u></Msg>
            </>
        ),
    },
    {
        key: 'music', name: 'Voice', channel: 'lounge', does: 'Music in your voice channels',
        talk: (
            <>
                <Msg who="m-4" name="Yusuf" n={0}>/play night drive</Msg>
                <Msg who="bot-music" name="Robtic Voice" bot n={1.6}>Now playing in Lounge</Msg>
                <div className="dt-embed ft-step" style={step(2.4)}>
                    <div className="dt-line"><i className="dt-cover"><ListMusic size={22} /></i><b>Night drive</b><span>1:12</span></div>
                    <div className="dt-bar"><i style={{ width: '46%' }} /></div>
                    <div className="dt-keys"><span className="dt-btn"><Pause size={16} />Pause</span><span className="dt-btn"><SkipForward size={16} />Skip</span></div>
                </div>
            </>
        ),
    },
    {
        key: 'guard', name: 'Guard', channel: 'server-log', does: 'Raids and spam, stopped',
        talk: (
            <>
                <Msg who="bot-guard" name="Robtic Guard" bot n={0}>14 new accounts joined in 8 seconds.</Msg>
                <div className="dt-embed ft-step" style={step(1.4)}>
                    <div className="dt-line"><i className="dt-cover"><ShieldCheck size={22} /></i><b>Raid stopped</b><span>14 removed</span></div>
                    <p>Written to the server log.</p>
                </div>
                <Msg who="m-1" name="Lina" n={2.6}>That was fast</Msg>
            </>
        ),
    },
];

export default function Talk() {
    const [at, setAt] = useState(0);
    const bot = BOTS[at]!;
    return (
        <section className="hl dt" id="features" aria-labelledby="dt-title">
            <div className="wrap hl-in">
                <h2 id="dt-title" className="rh-h2">Five bots. One happy server.</h2>
                <div className="dt-tabs" role="tablist" aria-label="Bots">
                    {BOTS.map((b, i) => (
                        <button key={b.key} type="button" role="tab" aria-selected={i === at} aria-controls="dt-room" onClick={() => setAt(i)}>
                            <img src={`${D}/bot-${b.key}.webp`} alt="" width="44" height="44" /><span>{b.name}</span>
                        </button>
                    ))}
                </div>
                <div className="dt-room" id="dt-room" role="tabpanel" aria-label={`Robtic ${bot.name}`}>
                    <div className="dt-head"><b><i>#</i>{bot.channel}</b><span>{bot.does}</span></div>
                    <div className="dt-talk" key={bot.key}>{bot.talk}</div>
                </div>
            </div>
        </section>
    );
}
