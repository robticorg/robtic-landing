import type { Metadata } from 'next';
import { ORIGIN } from '@/lib/site';
import { faqLd, pageMeta, SHARE } from '@/lib/seo';
import { DISCORD_FAQ } from '@/lib/faqs';
import { DISCORD_BOTS, DISCORD_STEPS, SERVICES } from '@/lib/services';
import Faq from '../Faq';
import DiscordLanding from './DiscordLanding';

// Robtic Discord's own page (DiscordLanding.tsx). The dashboard itself is /discord/public (robtic-discord):
// sign-in with Discord linked, then Robtic Discord's terms the first time.

const S = SERVICES.discord;

export const metadata: Metadata = pageMeta({
    title: 'Robtic Discord: ready-made Discord bots with a web dashboard',
    shareTitle: 'Robtic Discord',
    description:
        'Ready-made Discord bots for levels, staff, tickets, voice and raid protection, set up from one web dashboard ' +
        'in English or Arabic.',
    path: '/discord',
    share: SHARE.discord,
    keywords: ['Robtic Discord', 'Robtic', 'Robtic bots', 'Discord bots', 'Discord leveling bot', 'Discord ticket bot', 'Discord staff bot'],
});


export default function DiscordPage() {
    const ld = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${ORIGIN}/discord#service`,
        name: S.name,
        serviceType: 'Discord bots',
        url: `${ORIGIN}/discord`,
        description: metadata.description,
        provider: { '@id': `${ORIGIN}/#organization` },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Robtic Discord bots',
            itemListElement: DISCORD_BOTS.map((b) => ({ '@type': 'Offer', itemOffered: { '@type': 'SoftwareApplication', name: b.name, applicationCategory: 'CommunicationApplication', operatingSystem: 'Discord', description: b.text } })),
        },
    };
    const howTo = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Add a Robtic Discord bot to your server',
        step: DISCORD_STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text, url: `${ORIGIN}/discord#dl-steps-title` })),
    };
    const crumbs = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Robtic', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: S.name, item: `${ORIGIN}/discord` },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, crumbs, howTo, faqLd(DISCORD_FAQ.slice(0, 5))]) }} />
            {/* Signed out, the dashboard sends this straight to Discord's sign-in (no Robtic page in between). */}
            <DiscordLanding addHref={`${S.app}?signin=discord`} />

            <section className="block faq-sec" id="faq">
                <div className="wrap reveal">
                    <div className="faq-head">
                        <span className="pill">FAQ</span>
                        <h2>Discord questions</h2>
                        <p className="sub">About adding and setting up the bots.</p>
                    </div>
                    <Faq items={DISCORD_FAQ} limit={5} moreHref="/faq" />
                </div>
            </section>
        </>
    );
}
