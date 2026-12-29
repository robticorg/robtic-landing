import { useEffect } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import { ArrowRight } from 'lucide-react';

// The feature cards of the home page (home/Features.tsx) and the Hosting page (hosting/Runs.tsx). The markup is each
// piece's finished state; services.css (.ft) plays how it gets there, over and over, while the card is on screen
// (data-on). Cards rise the first time they are reached (data-in). With reduced motion, or without JavaScript,
// everything is simply there.

export const D = '/rl/robtic/site/discord';
export const step = (n: number) => ({ ['--n' as string]: n }) as CSSProperties;

export function Card({ title, text, href, big, children }: { title: string; text?: string; href?: string; big?: boolean; children: ReactNode }) {
    const body = (
        <>
            <div className="ft-show" aria-hidden="true">{children}</div>
            <div className="ft-words">
                <h3>{title}{href && <ArrowRight size={22} aria-hidden="true" />}</h3>
                {text && <p>{text}</p>}
            </div>
        </>
    );
    return href ? <a className="ft-card ft-big" href={href}>{body}</a> : <div className={`ft-card${big ? ' ft-big' : ''}`}>{body}</div>;
}

export function Msg({ who, name, bot, n, className = '', children }: { who: string; name: string; bot?: boolean; n: number; className?: string; children: ReactNode }) {
    return (
        <div className={`ft-msg ft-step ${className}`} style={step(n)}>
            <img src={who.startsWith('/') ? who : `${D}/${who}.webp`} alt="" width="36" height="36" loading="lazy" decoding="async" />
            <div><b>{name}{bot && <em>APP</em>}</b><p>{children}</p></div>
        </div>
    );
}

export function useCards(root: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const el = root.current!;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const wait = new Map<HTMLElement, number>();
        const io = new IntersectionObserver((seen) => {
            for (const { target, isIntersecting } of seen) {
                const card = target as HTMLElement;
                clearTimeout(wait.get(card));
                if (!isIntersecting) { delete card.dataset.on; continue; }
                // The piece starts once the card has risen: starting everything mid-scroll made the page stutter.
                wait.set(card, window.setTimeout(() => { card.dataset.on = ''; }, 'in' in card.dataset ? 150 : 850));
                card.dataset.in = '';
            }
        }, { threshold: 0.15 });
        // The pictures are fetched and unpacked while the scenes above are still on screen, not as the cards arrive.
        const ready = new IntersectionObserver((seen) => {
            if (!seen.some((e) => e.isIntersecting)) return;
            ready.disconnect();
            el.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}); });
            el.dataset.near = '';
        }, { rootMargin: '250% 0px' });
        ready.observe(el);
        el.querySelectorAll('.ft-card').forEach((c) => io.observe(c));
        // A light under the pointer, on the card it is over.
        const light = (e: PointerEvent) => {
            const card = (e.target as HTMLElement).closest<HTMLElement>('.ft-card');
            if (!card) return;
            const box = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - box.left}px`);
            card.style.setProperty('--y', `${e.clientY - box.top}px`);
        };
        el.addEventListener('pointermove', light, { passive: true });
        return () => { io.disconnect(); ready.disconnect(); wait.forEach((t) => clearTimeout(t)); el.removeEventListener('pointermove', light); };
    }, [root]);
}
