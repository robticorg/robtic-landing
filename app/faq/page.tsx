import type { Metadata } from 'next';
import { pageMeta, SHARE } from '@/lib/seo';
import { getSiteData, landingFaq } from '@/lib/site-data';
import { DISCORD_FAQ, ROBTIC_FAQ } from '@/lib/faqs';
import FaqView from './FaqView';

export const metadata: Metadata = pageMeta({
    title: 'Robtic FAQ: hosting, Discord bots and your account',
    description: 'Common questions about Robtic and your account, Robtic Hosting (bots, apps, plans, databases) and the Robtic Discord bots.',
    path: '/faq',
    share: SHARE.faq,
});

export default async function FaqPage() {
    const groups = [
        { id: 'robtic', tab: 'Your account', title: 'Robtic and your account', items: ROBTIC_FAQ },
        { id: 'hosting', tab: 'Hosting', title: 'Robtic Hosting', items: landingFaq(await getSiteData()) },
        { id: 'discord', tab: 'Discord', title: 'Robtic Discord', items: DISCORD_FAQ },
    ];

    // JSON-LD so the questions can show as rich results in search.
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: groups.flatMap((g) => g.items).map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <FaqView groups={groups} />
        </>
    );
}
