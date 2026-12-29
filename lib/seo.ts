import type { Metadata } from 'next';
import { ORIGIN } from '@/lib/site';

// One page's search and share data, whole. Next replaces a parent's openGraph / twitter objects instead of merging
// them, so every page gives all of it here: its own title, description, address and share picture. That's what makes
// "Robtic", "Robtic Hosting" and "Robtic Discord" each find their own landing page, and each link share its own card.

export const SHARE = {
    home: { url: '/rl/robtic/og/card-home.jpg', alt: 'Robtic: build it, run it, all on Robtic' },
    hosting: { url: '/rl/robtic/og/card-hosting.jpg', alt: 'Robtic Hosting: hosting for Discord bots, sites and APIs' },
    plans: { url: '/rl/robtic/og/card-plans.jpg', alt: 'Robtic Hosting: plans that grow with your bots' },
    discord: { url: '/rl/robtic/og/card-discord.jpg', alt: 'Robtic Discord: Discord bots, set up from one dashboard' },
    faq: { url: '/rl/robtic/og/card-faq.jpg', alt: 'Robtic: questions, answered' },
    gift: { url: '/rl/robtic/og/card-gift.jpg', alt: 'A gift for you from Robtic Hosting' },
    claimed: { url: '/rl/robtic/og/card-claimed.jpg', alt: 'This Robtic Hosting gift was claimed' },
    pay: { url: '/rl/robtic/og/card-pay.jpg', alt: 'Your Robtic payment' },
} as const;

export function pageMeta({
    title,
    description,
    path,
    share = SHARE.home,
    shareTitle,
    keywords,
}: {
    title: string;
    description: string;
    /** The page's own address ('/hosting'); also its canonical. */
    path: string;
    share?: { url: string; alt: string };
    /** A shorter title for share cards (defaults to the page title). */
    shareTitle?: string;
    keywords?: string[];
}): Metadata {
    const url = `${ORIGIN}${path === '/' ? '' : path}`;
    // A picture set in the admin console may live on another host: then its address is used as it is.
    const image = { url: /^https?:\/\//.test(share.url) ? share.url : `${ORIGIN}${share.url}`, width: 1200, height: 630, alt: share.alt };
    return {
        title,
        description,
        ...(keywords ? { keywords } : {}),
        alternates: { canonical: path },
        openGraph: { type: 'website', siteName: 'Robtic', locale: 'en_US', title: shareTitle ?? title, description, url, images: [image] },
        twitter: { card: 'summary_large_image', title: shareTitle ?? title, description, images: [image.url] },
    };
}

/** FAQPage JSON-LD for the questions a page shows (the same ones, in the same words). */
export function faqLd(items: ReadonlyArray<{ q: string; a: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    };
}

/** A legal page's description: its first paragraph, cut at a word to fit a search result (about 155 characters). */
export function excerpt(markdown: string, max = 155): string | undefined {
    const para = markdown.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^(#|[-*>|]|\d+\.)/.test(p));
    if (!para) return undefined;
    const text = para.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ');
    if (text.length <= max) return text;
    return text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,;:]$/, '') + '…';
}
