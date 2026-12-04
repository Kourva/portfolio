/**
 * The repositories worth their own page. Data comes from the GitHub API on
 * 2026-12-04 (stars, language, last push); only repos with real users are
 * listed here, forks and throwaway experiments are not.
 *
 * Repo pages are English only: the repositories, their READMEs and their
 * issues are English, so translating the wrapper would produce duplicate
 * English content under five URLs.
 */
export type Repo = {
    slug: string
    name: string
    url: string
    language: string
    stars: number
    updated: string
    /** One line for the list page. */
    summary: string
    /** Full description, used on the repo page. */
    description: string
    /** Concrete, verifiable points. Nothing here is guessed. */
    facts: string[]
}

export const REPOS: Repo[] = [
    {
        slug: 'awesomechatgptbot',
        name: 'AwesomeChatGPTBot',
        url: 'https://github.com/Kourva/AwesomeChatGPTBot',
        language: 'Python',
        stars: 156,
        updated: '2026-11-26',
        summary: 'Free ChatGPT Telegram bot with no API key, 156 stars.',
        description:
            'An async Telegram bot built on pyTelegramBotAPI with a modular provider layer. Any provider can be swapped in without touching the handlers, replies stream as they arrive, a Cloudflare Worker sits in front of the API, and sessions plus inline mode are built in. It runs free, with no API key of its own.',
        facts: [
            'Async pyTelegramBotAPI handlers, no blocking calls',
            'Modular multi-provider layer: swap the backend without editing the bot',
            'Streaming replies, session storage and inline mode',
            'A Cloudflare Worker proxy in front of the upstream API',
            'Python, MIT-style public repository, still the most used project of mine'
        ]
    },
    {
        slug: 'onlinesimbot',
        name: 'OnlineSimBot',
        url: 'https://github.com/Kourva/OnlineSimBot',
        language: 'Python',
        stars: 79,
        updated: '2026-01-08',
        summary: 'Telegram bot that hands out virtual numbers through OnlineSim.',
        description:
            'A Telegram bot that talks to OnlineSim and gives out virtual numbers on demand. Pick a country, get a number, receive the SMS inside the chat. Written in Python, kept small on purpose so the flow stays readable.',
        facts: [
            'Virtual numbers per country, requested and read inside Telegram',
            'Python, one process, no database server needed',
            '79 stars from people who wanted the flow without a web panel'
        ]
    },
    {
        slug: 'v2raydoprax',
        name: 'V2rayDoprax',
        url: 'https://github.com/Kourva/V2rayDoprax',
        language: 'Python',
        stars: 49,
        updated: '2024-08-28',
        summary: 'Bulk Vless and Vmess proxy generation on Cloudflare Workers.',
        description:
            'Generates thousands of Vless and Vmess proxy configs at once on top of Cloudflare Workers, with the helper tools around it. Written for people who need a batch of working configs, not one at a time.',
        facts: [
            'Bulk proxy generation instead of one-by-one config editing',
            'Runs on Cloudflare Workers, no server to keep alive',
            'Ships helper tools for cleaning and checking the output'
        ]
    },
    {
        slug: 'tempmailbot',
        name: 'TempMailBot',
        url: 'https://github.com/Kourva/TempMailBot',
        language: 'Python',
        stars: 37,
        updated: '2026-07-19',
        summary: 'Temporary inboxes, created and read from Telegram.',
        description:
            'Creates temporary email addresses and lets you read the mailbox without leaving Telegram. Useful for one-time signups where you do not want your real address in someone else database.',
        facts: [
            'Create an address, read the inbox, done, all inside the chat',
            'Python and the Telegram Bot API, no web frontend',
            'Still maintained: last push in July 2026'
        ]
    },
    {
        slug: 'cloudflare-workers',
        name: 'cloudflare-workers',
        url: 'https://github.com/Kourva/cloudflare-workers',
        language: 'JavaScript',
        stars: 35,
        updated: '2026-11-17',
        summary: 'A collection of small, single-purpose Workers.',
        description:
            'A curated set of small Cloudflare Workers. Each one lives in its own folder, does exactly one thing, and can be deployed on its own. The point is copy, paste, deploy, instead of pulling a framework for a ten-line job.',
        facts: [
            'One folder per Worker, one job per Worker',
            'JavaScript, no build step required',
            'Deploy a single folder without touching the rest'
        ]
    },
    {
        slug: 'fletgrm',
        name: 'FletGrm',
        url: 'https://github.com/Kourva/FletGrm',
        language: 'Python',
        stars: 34,
        updated: '2024-08-21',
        summary: 'A Telegram UI clone built with Flet.',
        description:
            'A Telegram interface clone written in Flet, with dynamic data and working chat screens. Built as an experiment in how far Python alone can go for desktop UI before you miss a real frontend framework.',
        facts: [
            'Telegram-like interface in pure Python with Flet',
            'Dynamic data and working chat screens, not static mockups',
            '34 stars, still the cleanest Flet example I have published'
        ]
    }
]

export const repoBySlug = (slug: string): Repo | undefined =>
    REPOS.find((repo) => repo.slug === slug)
