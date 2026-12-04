<template>
    <main class="list-page">
        <div class="container">
            <NLayout direction="v">
                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="overline" color="muted">CODE</NTitle>
                    <NTitle tag="h1" variant="dot" style="margin-top: 12px">
                        Open repositories
                    </NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 12px">
                        The repositories with real users. No forks, no generated boilerplate, no
                        tutorial copies: each one solves a problem I had, and each one has its own
                        page here with what it does and how it is built.
                    </NTitle>
                </NCard>

                <NBridge direction="v" />

                <NCard size="wide">
                    <NTitle tag="span" variant="overline" color="muted">Everything else</NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 8px">
                        <a
                            class="ext-link"
                            href="https://github.com/Kourva"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            github.com/Kourva
                        </a>
                        has every repository, including the small ones that do not deserve a page.
                    </NTitle>
                </NCard>

                <NBridge direction="v" />

                <!-- Cards, not table rows: the list keeps the homepage rhythm and
                     every other repository adds the dotted texture on top. -->
                <template v-for="(repo, index) in repos" :key="repo.slug">
                    <a class="entry" :href="repoHref(repo.slug)">
                        <NCard size="wide" :variant="index % 2 === 0 ? 'dotted' : 'default'">
                            <div class="entry-head">
                                <span class="entry-index">{{ String(index + 1).padStart(2, '0') }}</span>
                                <span class="entry-arrow" aria-hidden="true">→</span>
                            </div>
                            <NTitle tag="h2" variant="dot" class="entry-name">{{ repo.name }}</NTitle>
                            <NTitle tag="p" variant="body" color="secondary" class="entry-title">
                                {{ repo.summary }}
                            </NTitle>
                            <NTitle tag="span" variant="mono" color="muted" class="entry-mono">
                                {{ repo.language }} · {{ repo.stars }} ★
                            </NTitle>
                        </NCard>
                    </a>

                    <NBridge v-if="index < repos.length - 1" direction="v" />
                </template>
            </NLayout>
        </div>
    </main>
</template>

<script setup lang="ts">
import NBridge from '~/components/nothing/NBridge.vue'
import NCard from '~/components/nothing/NCard.vue'
import NLayout from '~/components/nothing/NLayout.vue'
import NTitle from '~/components/nothing/NTitle.vue'
import { REPOS } from '~/constants/repos'
import { SITE_URL } from '~/constants/seo'

// Repositories are English only: the READMEs, issues and code are English, so a
// translated wrapper would just repeat the same English text under five URLs.
defineI18nRoute({ locales: ['en'] })

definePageMeta({
    name: 'code'
})

const repos = REPOS

const repoHref = (slug: string) => `/code/${slug}/`

const title = 'Open repositories — Kourva'
const description =
    'The repositories with real users: AwesomeChatGPTBot, OnlineSimBot, V2rayDoprax, TempMailBot, cloudflare-workers and FletGrm, each with its own page.'

const canonical = `${SITE_URL}/code/`

useHead(() => ({
    title,
    meta: [
        { name: 'description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'CollectionPage',
                        '@id': canonical,
                        url: canonical,
                        name: title,
                        description,
                        inLanguage: 'en-US',
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${SITE_URL}/#person` },
                        breadcrumb: { '@id': `${canonical}#breadcrumb` },
                        mainEntity: {
                            '@type': 'ItemList',
                            numberOfItems: repos.length,
                            itemListElement: repos.map((repo, index) => ({
                                '@type': 'ListItem',
                                position: index + 1,
                                name: repo.name,
                                url: `${SITE_URL}${repoHref(repo.slug)}`
                            }))
                        }
                    },
                    {
                        '@type': 'BreadcrumbList',
                        '@id': `${canonical}#breadcrumb`,
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Kourva', item: `${SITE_URL}/` },
                            { '@type': 'ListItem', position: 2, name: 'Code', item: canonical }
                        ]
                    }
                ]
            })
        }
    ]
}))
</script>

<style scoped>
.list-page {
    padding-block: var(--space-16);
}

.container {
    max-width: var(--container-max, 1200px);
    margin-inline: auto;
    padding-inline: var(--container-padding, 20px);
}

.ext-link {
    color: var(--color-text);
    text-decoration: none;
    border-bottom: 1px solid var(--color-border-strong);
}

.ext-link:hover {
    color: var(--color-accent);
    border-color: var(--color-accent);
}

.entry {
    display: block;
    text-decoration: none;
    border-radius: 24px;
}

.entry:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
}

.entry :deep(.ncard) {
    transition: border-color var(--duration-fast, 150ms) var(--ease-out);
}

.entry:hover :deep(.ncard),
.entry:focus-visible :deep(.ncard) {
    border-color: var(--color-accent);
}

.entry-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.entry-index {
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: 0.68rem;
    letter-spacing: var(--ls-wider, 0.15em);
    color: var(--color-text-muted);
}

.entry-arrow {
    font-family: var(--font-mono, 'Lettera Mono');
    color: var(--color-text-muted);
    transition: transform var(--duration-fast, 150ms) var(--ease-out),
                color var(--duration-fast, 150ms) var(--ease-out);
}

.entry:hover .entry-arrow,
.entry:focus-visible .entry-arrow {
    transform: translateX(4px);
    color: var(--color-accent);
}

.entry-name {
    margin-top: 10px;
}

.entry-title {
    margin-top: 8px;
}

.entry-mono {
    display: block;
    margin-top: 12px;
    text-transform: uppercase;
    font-size: 0.62rem;
    letter-spacing: var(--ls-wider, 0.15em);
}
</style>
