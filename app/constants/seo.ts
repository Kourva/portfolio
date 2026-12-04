/**
 * Single source of truth for every SEO signal on the site.
 * Imported by nuxt.config.ts so the same values drive <head>, JSON-LD and the
 * static files in public/ (robots.txt, sitemap.xml, llms.txt).
 *
 * Change the canonical origin in ONE place: SITE_URL.
 *
 * GitHub Pages serves each directory at `<dir>/` and 301s `/fa` to `/fa/`.
 * Every URL this site emits (canonical, hreflang, sitemap, llms.txt) therefore
 * uses the trailing-slash form — the exact URL that answers with 200.
 */
import ar from '../../i18n/locales/ar.json'
import en from '../../i18n/locales/en.json'
import fa from '../../i18n/locales/fa.json'
import ru from '../../i18n/locales/ru.json'
import tr from '../../i18n/locales/tr.json'

export const SITE_URL = 'https://kourva.github.io'

/**
 * The visible page copy already lives in i18n/locales/*.json, including the
 * <title> and description for each language. Reading them here instead of
 * retyping them keeps one copy: a change in a locale file reaches <head>,
 * JSON-LD and hreflang without a second edit drifting out of sync.
 */
const MESSAGES = { en, fa, tr, ru, ar }

const pageMeta = (code: keyof typeof MESSAGES) => ({
    title: MESSAGES[code].meta.title,
    description: MESSAGES[code].meta.description
})

export const SITE = {
    url: SITE_URL,
    home: `${SITE_URL}/`,
    name: 'Sahand Farazmehr',
    nativeName: 'سهند فرازمهر',
    handle: 'Kourva',
    brand: 'Kowshan',
    title: MESSAGES.en.meta.title,
    shortTitle: 'Kourva — Fullstack Python Developer',
    description: MESSAGES.en.meta.description,
    email: 'realkourva@proton.me',
    city: 'Ardabil',
    region: 'Ardabil',
    country: 'IR',
    github: 'https://github.com/kourva',
    telegram: 'https://t.me/k0urv4',
    instagram: 'https://instagram.com/k0urv4',
    uiKit: 'https://kowshan-ui-kit.pages.dev/',
    ogImage: `${SITE_URL}/og.png`,
    ogImageAlt:
        'Kourva — Sahand Farazmehr, fullstack Vue and Nuxt developer, portfolio homepage',
    // Square avatar used for the Person entity. It is the identity image he
    // uses online, not a headshot; Google accepts either for `Person.image`.
    avatar: `${SITE_URL}/profile.jpeg`,
    avatarSize: 460,
    // Full ISO 8601 with the Iran offset — Google requires a datetime, not a bare date.
    lastUpdated: '2026-12-04T00:00:00+03:30',
    // Same date as sitemap.xml <lastmod> and humans.txt; bump all three together.
    locale: 'en_US'
} as const

export type LocaleSeo = {
    /** BCP 47 tag for <html lang>, JSON-LD inLanguage and hreflang. */
    lang: string
    /** Open Graph locale, e.g. fa_IR. */
    ogLocale: string
    jobTitle: string
    /** Mirrors meta.title in i18n/locales/<code>.json, so the JSON-LD page name matches <title>. */
    title: string
    /** Mirrors meta.description in i18n/locales/<code>.json. */
    description: string
}

/**
 * Structured data is written per locale, not just translated in the visible
 * page. A query in Persian, Arabic, Russian or Turkish then matches a JSON-LD
 * node in that language instead of an English description, which is what makes
 * the person entity readable to Google in every locale.
 */
export const LOCALE_SEO: Record<string, LocaleSeo> = {
    en: {
        lang: 'en-US',
        ogLocale: 'en_US',
        jobTitle: 'Fullstack Python Developer',
        ...pageMeta('en')
    },
    tr: {
        lang: 'tr-TR',
        ogLocale: 'tr_TR',
        jobTitle: 'Fullstack Python Geliştirici',
        ...pageMeta('tr')
    },
    ru: {
        lang: 'ru-RU',
        ogLocale: 'ru_RU',
        jobTitle: 'Фулстек Python разработчик',
        ...pageMeta('ru')
    },
    ar: {
        lang: 'ar-SA',
        ogLocale: 'ar_SA',
        jobTitle: 'مطوّر بايثون فل ستاك',
        ...pageMeta('ar')
    },
    fa: {
        lang: 'fa-IR',
        ogLocale: 'fa_IR',
        jobTitle: 'توسعه‌دهنده فول‌استک پایتون',
        ...pageMeta('fa')
    }
}

const PERSON_ID = `${SITE_URL}/#person`
const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * One @graph instead of five separate <script> blocks: every node is wired by
 * @id, so Google reads Person, Kowshan, the site and the projects as a single
 * connected entity instead of orphaned fragments.
 */
export const buildStructuredData = (localeCode: string = 'en', pageUrl: string = SITE.home) => {
    const locale = LOCALE_SEO[localeCode] ?? LOCALE_SEO.en
    const inLanguage = locale.lang
    const jobTitle = locale.jobTitle
    // The ProfilePage node describes the page it is emitted on, so /fa/ and /
    // each get their own @id and url instead of both pointing at the English
    // home. Person, Kowshan and WebSite stay site-wide, as they should.
    const profileId = `${pageUrl}#profilepage`
    const breadcrumbId = `${pageUrl}#breadcrumb`

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': PERSON_ID,
                name: SITE.name,
                // Split as well as whole: Google reconciles a bare "Sahand" or
                // "Farazmehr" query against these, where alternateName needs the
                // full string.
                givenName: 'Sahand',
                familyName: 'Farazmehr',
                // Latin, Persian and Cyrillic spellings, so a name search in any of
                // the site's languages resolves to this person.
                alternateName: [SITE.handle, SITE.nativeName, 'Саханд Фаразмехр', 'k0urv4'],
                url: SITE.home,
                image: {
                    '@type': 'ImageObject',
                    url: SITE.avatar,
                    width: SITE.avatarSize,
                    height: SITE.avatarSize
                },
                jobTitle,
                description: locale.description,
                email: `mailto:${SITE.email}`,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: SITE.city,
                    addressRegion: SITE.region,
                    addressCountry: SITE.country
                },
                // areaServed lives on the Organization node: it is not a Person property.
                sameAs: [SITE.github, SITE.telegram, SITE.instagram, SITE.uiKit],
                // Stable, non-URL identifier for this exact person entity.
                identifier: {
                    '@type': 'PropertyValue',
                    propertyID: 'KourvaPersonID',
                    value: 'sahand-farazmehr'
                },
                knowsAbout: [
                    'Vue.js',
                    'Nuxt',
                    'Laravel',
                    'PHP',
                    'Python',
                    'TypeScript',
                    'JavaScript',
                    'Django',
                    'Odoo',
                    'Linux administration',
                    'SQL',
                    'Kivy',
                    'Flet',
                    'Telegram Bot API',
                    'Web application security',
                    'CSS',
                    'GSAP'
                ],
                hasOccupation: {
                    '@type': 'Occupation',
                    name: jobTitle,
                    skills: 'Python, Django, Vue 3, Nuxt 4, Laravel, PHP, TypeScript, Linux, web security',
                    occupationLocation: { '@type': 'Country', name: 'Iran' }
                },
                worksFor: { '@id': ORG_ID },
                knowsLanguage: [
                    { '@type': 'Language', name: 'Persian', alternateName: 'fa' },
                    { '@type': 'Language', name: 'English', alternateName: 'en' }
                ],
                interactionStatistic: [
                    {
                        '@type': 'InteractionCounter',
                        name: 'GitHub followers',
                        interactionType: { '@type': 'FollowAction' },
                        userInteractionCount: 2290
                    },
                    {
                        '@type': 'InteractionCounter',
                        name: 'GitHub stars earned',
                        interactionType: { '@type': 'LikeAction' },
                        userInteractionCount: 1309
                    }
                ],
                // knownFor is not a Schema.org property; subjectOf is the valid link
                // to the work this person is known for.
                subjectOf: {
                    // SoftwareSourceCode, not CreativeWork: codeRepository and
                    // programmingLanguage are only valid on this subclass.
                    '@type': 'SoftwareSourceCode',
                    '@id': 'https://github.com/Kourva/AwesomeChatGPTBot',
                    name: 'AwesomeChatGPTBot',
                    alternateName: 'Free ChatGPT Telegram bot',
                    description:
                        'Async pyTelegramBotAPI bot with a modular multi-provider layer, streaming, a Cloudflare Worker proxy, sessions and inline mode. Free, no API key — 156 stars on GitHub.',
                    keywords:
                        'Telegram bot, pyTelegramBotAPI, ChatGPT bot, streaming, Python, Cloudflare Worker proxy, inline mode',
                    url: 'https://github.com/Kourva/AwesomeChatGPTBot',
                    codeRepository: 'https://github.com/Kourva/AwesomeChatGPTBot',
                    programmingLanguage: 'Python',
                    author: { '@id': PERSON_ID }
                }
            },
            {
                '@type': 'Organization',
                '@id': ORG_ID,
                name: SITE.brand,
                alternateName: SITE.handle,
                url: SITE.home,
                logo: {
                    '@type': 'ImageObject',
                    // Raster, not SVG: Google's logo guidelines reject SVG for Organization.logo.
                    url: `${SITE_URL}/logo.png`,
                    width: 195,
                    height: 182
                },
                image: SITE.ogImage,
                description:
                    'Kowshan is a small independent software studio — three developers and one designer — building web platforms with Python, Django, Vue, Nuxt and Laravel.',
                founder: { '@id': PERSON_ID },
                email: `mailto:${SITE.email}`,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: SITE.city,
                    addressRegion: SITE.region,
                    addressCountry: SITE.country
                },
                areaServed: [
                    { '@type': 'Country', name: 'Iran' },
                    { '@type': 'Place', name: 'Worldwide (remote)' }
                ],
                numberOfEmployees: {
                    '@type': 'QuantitativeValue',
                    minValue: 3,
                    maxValue: 4
                },
                sameAs: [
                    SITE.github,
                    'https://github.com/kowshan',
                    SITE.instagram,
                    SITE.uiKit
                ],
                contactPoint: [
                    {
                        '@type': 'ContactPoint',
                        contactType: 'project inquiries',
                        email: `mailto:${SITE.email}`,
                        availableLanguage: ['en', 'fa']
                    }
                ]
            },
            {
                '@type': 'WebSite',
                '@id': WEBSITE_ID,
                url: SITE.home,
                name: SITE.shortTitle,
                alternateName: 'Kourva Portfolio',
                description: locale.description,
                inLanguage,
                publisher: { '@id': PERSON_ID },
                copyrightHolder: { '@id': PERSON_ID }
            },
            {
                '@type': 'ProfilePage',
                '@id': profileId,
                url: pageUrl,
                name: locale.title,
                description: locale.description,
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': PERSON_ID },
                mainEntity: { '@id': PERSON_ID },
                inLanguage,
                dateModified: SITE.lastUpdated,
                primaryImageOfPage: {
                    '@type': 'ImageObject',
                    url: SITE.ogImage,
                    width: 1200,
                    height: 582,
                    caption: SITE.ogImageAlt
                },
                breadcrumb: { '@id': breadcrumbId },
                hasPart: [
                    {
                        '@type': 'SoftwareApplication',
                        name: 'Asayroom',
                        applicationCategory: 'HealthApplication',
                        operatingSystem: 'Web',
                        url: 'https://asayroom.ir',
                        description:
                            'National therapy platform for psychology, psychiatry and counselling — multilingual, in-person and online, with video verification, nested article categories, assessments and in-app payments.',
                        author: { '@id': PERSON_ID }
                    },
                    {
                        '@type': 'SoftwareApplication',
                        name: 'NIGC CRM',
                        applicationCategory: 'BusinessApplication',
                        operatingSystem: 'Web',
                        url: 'https://crm.nigc-ar.ir/',
                        description:
                            'Internal CRM for the National Iranian Gas Company, built as one of three independent Vue applications with its own visual identity.',
                        author: { '@id': PERSON_ID }
                    },
                    {
                        '@type': 'SoftwareApplication',
                        name: 'NIGC Field PWA',
                        applicationCategory: 'BusinessApplication',
                        operatingSystem: 'Web',
                        url: 'https://es.nigc-ar.ir/pwa2',
                        description:
                            'Progressive web app for field operations at the National Iranian Gas Company, with an in-app photo capture flow for tasks.',
                        author: { '@id': PERSON_ID }
                    },
                    {
                        '@type': 'SoftwareApplication',
                        name: 'Cafe Mahour',
                        applicationCategory: 'BusinessApplication',
                        operatingSystem: 'Web',
                        description:
                            'Reservation-first platform for a cafe built around consultants and brokers: table booking, bundled packages, menu and a two-level admin.',
                        author: { '@id': PERSON_ID }
                    },
                    {
                        '@type': 'SoftwareApplication',
                        name: 'Baam',
                        applicationCategory: 'BusinessApplication',
                        operatingSystem: 'Web',
                        description:
                            'Professional qualification platform for inspectors, evaluators and auditors: resume builder, job selection and automatic skill-gap analysis.',
                        author: { '@id': PERSON_ID }
                    },
                    {
                        // Runs on the clinic's own machine: offline-first, not a hosted SaaS.
                        '@type': 'SoftwareApplication',
                        name: 'Denta',
                        alternateName: 'Denta clinic management',
                        applicationCategory: 'HealthApplication',
                        operatingSystem: 'Web (self-hosted, offline-capable)',
                        description:
                            'Single-clinic dental practice manager for Persian, right-to-left clinics. Jalali calendar booking with day/week/month views, a 32-tooth odontogram with per-surface findings, treatment plans with tariffs and PDFs, laboratory kanban, payments with installments and insurance, stock forecasting with depletion alerts, and one-file JSON backup. Django 6 + Nuxt 4.',
                        keywords:
                            'dental clinic software, practice management, odontogram, Jalali calendar, self-hosted, offline, Persian RTL, Django, Nuxt',
                        softwareRequirements: 'Runs locally on the clinic computer, no internet required',
                        inLanguage: 'fa-IR',
                        author: { '@id': PERSON_ID }
                    }
                ]
            },
            {
                '@type': 'BreadcrumbList',
                '@id': breadcrumbId,
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: pageUrl
                    }
                ]
            }
        ]
    }
}
