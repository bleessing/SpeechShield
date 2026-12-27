import {SITE, type PageSeo} from './pages.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Теги страницы без <title>: одинаковые при сборке и в браузере. */
export const headHtml = (path: string, page: PageSeo) => {
    const meta = (attr: string, name: string, content: string) => `<meta data-seo ${attr}="${name}" content="${esc(content)}">`;
    const image = page.image ?? '/og/speechshield.jpg';   // SVG соцсети не показывают
    return [
        meta('name', 'description', page.description),
        meta('name', 'robots', page.noindex ? 'noindex' : 'index, follow'),
        ...(page.noindex ? [] : [`<link data-seo rel="canonical" href="${SITE}${path}">`, meta('property', 'og:url', SITE + path)]),
        meta('property', 'og:type', page.type ?? 'website'),
        meta('property', 'og:title', page.title),
        meta('property', 'og:description', page.description),
        meta('property', 'og:image', SITE + image),
        meta('property', 'og:image:width', '1102'),
        meta('property', 'og:image:height', '630'),
        meta('property', 'og:locale', 'ru_RU'),
        meta('property', 'og:site_name', 'SpeechShield'),
        meta('name', 'twitter:card', 'summary_large_image'),
        ...(page.schemas ?? []).map((s) => `<script data-seo type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
    ].join('\n    ');
};
