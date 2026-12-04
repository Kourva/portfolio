/**
 * One entry per shipped project. The homepage cards, the header links, the
 * per-project pages and public/sitemap.xml all describe the same five projects,
 * so the metadata lives here instead of being repeated in each place.
 *
 * Copy is NOT here: every user-facing string comes from i18n/locales/<code>.json
 * under `projects.<key>.*`, which means each project page is a real localized
 * page and not an English page behind a locale prefix.
 */
export type ProjectLink = { labelKey: string; href: string }

export type ProjectImage = { src: string; width: number; height: number; alt: string }

export type Project = {
    /** URL segment: /projects/<slug>/ */
    slug: string
    /** Key inside the `projects` object of the locale files. */
    key: string
    name: string
    /** Short label for the header nav. */
    short: string
    /** Schema.org applicationCategory for the project page JSON-LD. */
    category: string
    operatingSystem: string
    /** How many `projects.<key>.f1..fN` feature strings the page renders. */
    features: number
    /** Empty = no public deployment, so the page shows a disabled CTA. */
    links: ProjectLink[]
    image?: ProjectImage
}

export const PROJECTS: Project[] = [
    {
        slug: 'asayroom',
        key: 'asayroom',
        name: 'Asayroom',
        short: 'Asayroom',
        category: 'HealthApplication',
        operatingSystem: 'Web',
        features: 7,
        links: [{ labelKey: 'projects.asayroom.cta', href: 'https://asayroom.ir' }],
        image: {
            src: '/projects/asayroom.webp',
            width: 1920,
            height: 925,
            alt: 'Asayroom therapy platform landing page'
        }
    },
    {
        slug: 'nigc',
        key: 'nigc',
        name: 'NIGC',
        short: 'NIGC',
        category: 'BusinessApplication',
        operatingSystem: 'Web',
        features: 9,
        links: [
            { labelKey: 'projects.nigc.pwa', href: 'https://es.nigc-ar.ir/pwa2' },
            { labelKey: 'projects.nigc.crm', href: 'https://crm.nigc-ar.ir/' }
        ],
        image: {
            src: '/projects/nigc.webp',
            width: 1920,
            height: 925,
            alt: 'National Iranian Gas Company internal web applications'
        }
    },
    {
        slug: 'mahour',
        key: 'mahour',
        name: 'Cafe Mahour',
        short: 'Mahour',
        category: 'BusinessApplication',
        operatingSystem: 'Web',
        features: 6,
        links: []
    },
    {
        slug: 'baam',
        key: 'baam',
        name: 'Baam',
        short: 'Baam',
        category: 'BusinessApplication',
        operatingSystem: 'Web',
        features: 6,
        links: [],
        image: {
            src: '/projects/baam.webp',
            width: 1920,
            height: 925,
            alt: 'Baam professional qualification platform'
        }
    },
    {
        slug: 'denta',
        key: 'denta',
        name: 'Denta',
        short: 'Denta',
        category: 'HealthApplication',
        operatingSystem: 'Web (self-hosted, offline-capable)',
        features: 7,
        links: [],
        image: {
            src: '/projects/denta.webp',
            width: 1910,
            height: 920,
            alt: 'Denta dashboard: Jalali day view with the current and next patient strip'
        }
    }
]

export const projectBySlug = (slug: string): Project | undefined =>
    PROJECTS.find((project) => project.slug === slug)
