import type { FaqItem } from '@/lib/site-data';
import { art } from '@/lib/season';
import AskIsland from '../AskIsland';
import Faq from '../Faq';
import Snow from '../Snow';

// The questions at the end of the home page, in the same painted night: the question-mark island floats on the left, the
// first questions stand on the right. The full list is /faq. No character here: he sits on the footer's name just below.

const ART = '/rl/robtic/site/hero';

export default function Questions({ items }: { items: FaqItem[] }) {
    return (
        <section className="rh hq" id="faq" aria-labelledby="hq-title">
            <div className="hq-sky" aria-hidden="true">
                <picture>
                    <source media="(orientation: portrait)" srcSet={art(`${ART}/isles-sky-tall.webp`)} />
                    <img src={art(`${ART}/isles-sky-wide.webp`)} alt="" loading="lazy" />
                </picture>
                <Snow />
            </div>
            <div className="wrap hq-in reveal">
                <AskIsland lazy />
                <div className="fq-lists">
                    <h2 id="hq-title" className="rh-h2">Questions, answered.</h2>
                    <Faq items={items} limit={6} moreHref="/faq" />
                </div>
            </div>
        </section>
    );
}
