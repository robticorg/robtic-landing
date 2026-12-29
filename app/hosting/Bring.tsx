'use client';

import { useState } from 'react';
import { CODE, LANGS } from './code';

// Inside the building: after the opening the page is in the data center's server hall, and the visitor's own bot is
// there, in its language, online. The tabs are clicked, never timed.

const ART = '/rl/robtic/site/hero';

export default function Bring() {
    const [lang, setLang] = useState(LANGS[0]!);
    const code = CODE[lang]!;
    return (
        <section className="hl" aria-labelledby="rh-code-title">
            <picture className="hl-art" aria-hidden="true">
                <source media="(max-width: 900px) and (orientation: portrait)" srcSet={`${ART}/hall-tall.webp`} />
                <img src={`${ART}/hall-wide.webp`} alt="" loading="lazy" decoding="async" />
            </picture>
            <div className="wrap hl-in">
                <h2 id="rh-code-title" className="rh-h2">Bring the bot you already have.</h2>
                <p className="rh-sub">Upload it, start from a ready Discord bot, or clone it from GitHub.</p>
                <div className="rh-editor">
                    <div className="rh-tabs" role="tablist" aria-label="Language">
                        {LANGS.map((l) => (
                            <button key={l} type="button" role="tab" aria-selected={lang === l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l}</button>
                        ))}
                        <span className="rh-file">{code.file}</span>
                    </div>
                    <pre className="rh-src" key={lang}>
                        {code.lines.map((line, i) => <span key={i} style={{ ['--i' as string]: i }}><em>{i + 1}</em>{line}{'\n'}</span>)}
                    </pre>
                    <div className="rh-out"><i /> {lang === 'Bun' ? 'Listening on https://api.example.com' : 'my-bot#0420 is online'}</div>
                </div>
            </div>
        </section>
    );
}
