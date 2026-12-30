import type { Metadata } from 'next';
import { ORIGIN } from '@/lib/site';
import { pageMeta, SHARE } from '@/lib/seo';
import { getSiteData, priceMap } from '@/lib/site-data';
import { PLANS, limitRows } from '@/lib/plans';
import { SERVICES } from '@/lib/services';
import HostingLanding from './HostingLanding';

// Robtic Hosting's own page, in the home page's painted night: its data center, then the product (code, console, panel)
// as the pictures (HostingLanding.tsx). Starting Hosting happens in the app (/hosting/dashboard): sign-in, then Hosting's terms the first time.

const S = SERVICES.hosting;

export const metadata: Metadata = pageMeta({
    title: 'Robtic Hosting: host Discord bots, websites and APIs',
    shareTitle: 'Robtic Hosting',
    description:
        'Host Discord bots (discord.js, discord.py), websites and APIs from your browser: live console, code editor, ' +
        'MongoDB, Redis and backups. First month free.',
    path: '/hosting',
    share: SHARE.hosting,
    keywords: ['Robtic Hosting', 'Robtic', 'Discord bot hosting', 'host discord.js bot', 'host discord.py bot', 'free Discord bot hosting'],
});


export default async function HostingPage() {
    const site = await getSiteData();
    const prices = priceMap(site);
    const plans = PLANS.filter((p) => p.group === 'individual');

    const ld = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${ORIGIN}/hosting#service`,
        name: S.name,
        serviceType: 'Discord bot, website and API hosting',
        url: `${ORIGIN}/hosting`,
        description: metadata.description,
        provider: { '@id': `${ORIGIN}/#organization` },
        termsOfService: `${ORIGIN}${S.terms}`,
    };
    const crumbs = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Robtic', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: S.name, item: `${ORIGIN}/hosting` },
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, crumbs]) }} />

            <HostingLanding
                appHref={S.app}
                plans={plans.map((p) => ({
                    key: p.key,
                    name: p.name,
                    price: p.trialDays ? `Free for ${p.trialDays} days` : (prices[p.key] ?? 'Price soon'),
                    rows: limitRows(p).slice(0, 3),
                    free: !!p.trialDays,
                }))}
            />
        </>
    );
}
