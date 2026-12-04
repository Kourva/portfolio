/**
 * Articles. Plain text, no markup tricks: each block is a heading plus
 * paragraphs, which keeps the page readable and the HTML cheap.
 *
 * Articles are English only for now. When the Persian version exists it gets
 * its own entry, not a translation key.
 */
export type ArticleBlock = { heading: string; paragraphs: string[] }

export type Article = {
    slug: string
    title: string
    /** Meta description, roughly under 160 characters. */
    description: string
    date: string
    dateLabel: string
    readingTime: string
    tags: string[]
    blocks: ArticleBlock[]
}

export const ARTICLES: Article[] = [
    {
        slug: 'who-i-am',
        title: 'Who I am, and what I actually do',
        description:
            'Sahand Farazmehr, known online as Kourva. A fullstack developer in Ardabil, Iran: how I started with Python and bots, what I build now, and how I work.',
        date: '2026-12-04',
        dateLabel: 'Dec 4 2026',
        readingTime: '4 min read',
        tags: ['about', 'career', 'python', 'vue'],
        blocks: [
            {
                heading: 'The short version',
                paragraphs: [
                    'My name is Sahand Farazmehr. Online I go by Kourva. I am a fullstack developer living in Ardabil, Iran, and I have been getting paid to write software for six years. Before that there were another two or three years of learning on my own, most of it at night, most of it because I wanted a tool that did not exist yet.',
                    'I work mostly with Vue, Nuxt, Laravel and Python. On a normal week I am the frontend half of a small team, and the backend developer next to me handles the server side. On freelance work I usually do both halves, frontend first because that is where the visible problems are.'
                ]
            },
            {
                heading: 'How I started',
                paragraphs: [
                    'I did not start with web development. I started with Python scripts that solved my own problems: renaming files, scraping a page, sending something to a Telegram chat. Then I found the Telegram Bot API and wrote bots for two years. Some of them still run with real users, and one of them, AwesomeChatGPTBot, is the repository most people know me for.',
                    'From bots I moved to Android apps with Kivy, then to Flet, then to Django because a bot could not hold a real form and a real database. Django is what pulled me into the web. HTML and CSS came after, then JavaScript, then Vue, and at some point the frontend stopped being the part I tolerated and became the part I prefer.'
                ]
            },
            {
                heading: 'What I do now',
                paragraphs: [
                    'For the last three years I have worked fullstack, often on two jobs at once. That means Vue and Laravel on one side, Odoo and Django on the other, and a lot of translating between what a business asks for and what the code can actually do this month.',
                    'The projects I am proud of are not demos. A national therapy platform that handles verification, payments and appointments. Three separate applications for the National Iranian Gas Company, each with its own visual identity. A dental clinic manager that runs on one computer, offline, in Persian, for a dentist who does not want a monthly subscription. A qualification platform for inspectors. A cafe built around reservations instead of a menu page.',
                    'I care about the boring parts. Loading states, empty states, error states. What happens when the network dies in the middle of a payment. What happens when the user clicks twice. Those are the parts that decide whether software feels finished.'
                ]
            },
            {
                heading: 'How I work',
                paragraphs: [
                    'Plain CSS before a framework. Small dependencies, or none. Git from the first commit. Folder names a new developer can guess. Motion only where it explains something, which usually means one transition and not five.',
                    'I also use AI, mostly for the parts I already know how to do: spacing math, repetitive CSS, searching documentation, checking an error message I have seen before. I write the structure and make the decisions. Every output gets read before it goes into the codebase, because I am the one who has to maintain it.',
                    'I am honest about what I do not know. Production load balancing is theory for me. I can read a schema and write a query but I am not a DBA. I know how XSS, SQL injection, IDOR and DDoS work and how to close the obvious doors, and I know when a project needs someone who does security full time.'
                ]
            },
            {
                heading: 'This website',
                paragraphs: [
                    'This site is Nuxt 4, pure CSS, no UI framework, generated as static HTML and served from GitHub Pages. The visual language comes from Nothing OS: monochrome, dot matrix, one red accent used like a warning light. Five fonts, one of them a variable weight I converted to woff2 so the page does not ship a 160 KB file for Latin body text.',
                    'It exists in five languages. English is the source, Persian is the second one, and Turkish, Russian and Arabic are there because the projects I build are used in those languages too. Every language has a real URL with a trailing slash, proper hreflang tags, its own canonical and its own structured data, which is more work than it sounds and the reason this site got rejected by Search Console twice before it worked.',
                    'The whole thing is open. The repository is public at github.com/Kourva/portfolio, and if you want to know how a specific part works, ask me and I will write it down here.'
                ]
            },
            {
                heading: 'What I am doing next',
                paragraphs: [
                    'I am employed fullstack and not planning to leave. I do take extra work alongside it, small and well scoped: a frontend that needs a real implementation, a backend that needs a second pair of hands, a project that needs someone to sit down and finish it. If that sounds like your situation, email or Telegram is the fastest way to reach me.',
                    'I also plan to write here. Not long essays, just short notes on the things I had to figure out the hard way. A calendar component that works in the Jalali calendar. Building an offline first app for a clinic. Why a static site needed three attempts to get indexed. When those exist, they will show up on this page.'
                ]
            }
        ]
    }
]

export const articleBySlug = (slug: string): Article | undefined =>
    ARTICLES.find((article) => article.slug === slug)
