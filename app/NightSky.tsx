import type { ReactNode } from 'react';
import { art } from '@/lib/season';
import Snow from './Snow';

// The painted night sky behind a whole page (the plans and the FAQ): one screen of it stays while the page scrolls over it.

const ART = '/rl/robtic/site/hero';

export default function NightSky({ children }: { children: ReactNode }) {
    return (
        <div className="rm sk">
            <div className="rm-bg" aria-hidden="true">
                <div className="sk-art">
                    <picture>
                        <source media="(orientation: portrait)" srcSet={art(`${ART}/isles-sky-tall.webp`)} />
                        <img src={art(`${ART}/isles-sky-wide.webp`)} alt="" fetchPriority="high" />
                    </picture>
                    <Snow />
                </div>
            </div>
            {children}
        </div>
    );
}
