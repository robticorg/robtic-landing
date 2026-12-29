import { ArrowRight } from 'lucide-react';

// Robtic's two services on one screen: the data center on the left, the Discord community on the right, one line and the
// two ways in between them. Pointing at a button lights its side. The motion is all in services.css (.sv).

const ART = '/rl/robtic/site/hero';

export default function Services() {
    return (
        <section className="sv" id="services" aria-labelledby="sv-title">
            <div className="sv-side sv-hosting" aria-hidden="true"><img src={`${ART}/datacenter.webp`} alt="" width="1500" height="1500" loading="lazy" /></div>
            <div className="sv-side sv-discord" aria-hidden="true"><img src={`${ART}/community.webp`} alt="" width="1500" height="1500" loading="lazy" /></div>
            <div className="sv-mid">
                <h2 id="sv-title">Host your apps. <span>Run your Discord.</span></h2>
                <div className="sv-go">
                    <a className="hm-solid sv-h" href="/hosting">Explore Hosting <ArrowRight size={17} aria-hidden="true" /></a>
                    <a className="hm-solid sv-d" href="/discord">Explore Discord <ArrowRight size={17} aria-hidden="true" /></a>
                </div>
            </div>
        </section>
    );
}
