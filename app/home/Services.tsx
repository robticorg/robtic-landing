import { ArrowRight } from 'lucide-react';

// Robtic's two services in one painted night: the data center's island on the left, the Discord town's on the right, one
// line and the two ways in under the same moon. Their lamps come on as you arrive and pointing at a button lights its
// island. The motion is all in services.css (.sv).

const ART = '/rl/robtic/site/hero';
const TALL = '(max-width: 900px) and (orientation: portrait)';

const Lamps = ({ of }: { of: string }) => (
    <picture className={`sv-lit ${of}`}>
        <source media={TALL} srcSet={`${ART}/isles-tall-lit.webp`} />
        <img src={`${ART}/isles-wide-lit.webp`} alt="" loading="lazy" />
    </picture>
);

export default function Services() {
    return (
        <section className="sv" id="services" aria-labelledby="sv-title">
            <div className="sv-art" aria-hidden="true">
                <picture>
                    <source media={TALL} srcSet={`${ART}/isles-tall.webp`} width="1240" height="2193" />
                    <img src={`${ART}/isles-wide.webp`} alt="" width="2560" height="1448" loading="lazy" />
                </picture>
                <i className="sv-clouds" />
                <i className="sv-dusk" />
                <Lamps of="sv-hosting" />
                <Lamps of="sv-discord" />
            </div>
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
