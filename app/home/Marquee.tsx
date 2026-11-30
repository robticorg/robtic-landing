import type { ReactNode } from 'react';

// Magic UI's Marquee, ported: the row's content repeats and slides by exactly one copy, so it loops with no seam.
// Hover pauses it; `reverse` runs it the other way. Copies after the first are hidden from screen readers. With reduced
// motion the CSS stops it and shows one wrapped copy (.hm-mq).

export default function Marquee({ children, reverse = false, seconds = 50, label }: { children: ReactNode; reverse?: boolean; seconds?: number; label: string }) {
    return (
        <div className={`hm-mq${reverse ? ' rev' : ''}`} style={{ ['--dur' as string]: `${seconds}s` }} role="group" aria-label={label}>
            {[0, 1, 2, 3].map((i) => (
                <div className="hm-mq-track" key={i} aria-hidden={i > 0 ? true : undefined}>{children}</div>
            ))}
        </div>
    );
}
