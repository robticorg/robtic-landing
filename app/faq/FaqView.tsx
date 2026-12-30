'use client';

import { useEffect, useState } from 'react';
import type { FaqItem } from '@/lib/site-data';
import { art } from '@/lib/season';
import Faq from '../Faq';
import NightSky from '../NightSky';
import Sitter from '../Sitter';

// The FAQ under the painted night: the questions of one subject at a time on the left, and on the right the character
// sitting on a question mark. A link to a subject (/faq#hosting) opens it.

export interface FaqGroup { id: string; tab: string; title: string; items: FaqItem[] }

export default function FaqView({ groups }: { groups: FaqGroup[] }) {
    const [on, setOn] = useState(groups[0].id);

    useEffect(() => {
        const read = () => {
            const id = window.location.hash.slice(1);
            if (groups.some((g) => g.id === id)) setOn(id);
        };
        read();
        window.addEventListener('hashchange', read);
        return () => window.removeEventListener('hashchange', read);
    }, [groups]);

    const pick = (id: string) => {
        setOn(id);
        window.history.replaceState(window.history.state, '', `#${id}`);
    };

    return (
        <NightSky>
            <section className="rh fq wrap" aria-labelledby="fq-title">
                <div className="fq-head">
                    <h1 id="fq-title">Questions, answered.</h1>
                    <div className="rh-ptabs" role="group" aria-label="Questions about">
                        {groups.map((g) => (
                            <button key={g.id} type="button" aria-pressed={g.id === on} className={g.id === on ? 'on' : ''} onClick={() => pick(g.id)}>{g.tab}</button>
                        ))}
                    </div>
                </div>
                <div className="fq-art" aria-hidden="true">
                    <div className="fq-mark">
                        <img src={art('/rl/robtic/site/hero/ask.webp')} alt="" width={900} height={1490} />
                        <div className="fq-seat"><Sitter /></div>
                    </div>
                </div>
                {/* Every subject is in the page, so search engines and "find" on the page can read them all. */}
                <div className="fq-lists">
                    {groups.map((g) => (
                        <div key={g.id} hidden={g.id !== on}>
                            <h2 className="sr-only">{g.title}</h2>
                            <Faq items={g.items} showImage={false} />
                        </div>
                    ))}
                </div>
            </section>
        </NightSky>
    );
}
