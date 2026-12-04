<template>
    <main class="list-page">
        <div class="container">
            <NLayout direction="v">
                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="overline" color="muted">WRITING</NTitle>
                    <NTitle tag="h1" variant="dot" style="margin-top: 12px">
                        Notes and articles
                    </NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 12px">
                        Short pieces about the work: what I built, what broke, and what I would do
                        differently. No tutorials copied from documentation, only things I had to
                        figure out myself.
                    </NTitle>
                </NCard>

                <NBridge direction="v" />

                <!-- Each note is a card joined by the same bridge as the homepage,
                     alternating the dotted texture with the plain surface. -->
                <template v-for="(article, index) in articles" :key="article.slug">
                    <a class="entry" :href="`/articles/${article.slug}/`">
                        <NCard size="wide" :variant="index % 2 === 0 ? 'dotted' : 'default'">
                            <div class="entry-head">
                                <span class="entry-date">{{ article.dateLabel }}</span>
                                <span class="entry-arrow" aria-hidden="true">→</span>
                            </div>
                            <NTitle tag="h2" variant="dot" class="entry-title">{{ article.title }}</NTitle>
                            <NTitle tag="p" variant="body" color="secondary" class="entry-desc">
                                {{ article.description }}
                            </NTitle>
                            <NTitle tag="span" variant="mono" color="muted" class="entry-meta">
                                {{ article.readingTime }} · {{ article.tags.join(', ') }}
                            </NTitle>
                        </NCard>
                    </a>

                    <NBridge v-if="index < articles.length - 1" direction="v" />
                </template>

                <NBridge direction="v" />

                <NCard size="wide">
                    <NTitle tag="span" variant="overline" color="muted">More coming</NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 8px">
                        More notes are being written. Check back, or follow the repository.
                    </NTitle>
                </NCard>
            </NLayout>
        </div>
    </main>
</template>

<script setup lang="ts">
import NBridge from '~/components/nothing/NBridge.vue'
import NCard from '~/components/nothing/NCard.vue'
import NLayout from '~/components/nothing/NLayout.vue'
import NTitle from '~/components/nothing/NTitle.vue'
import { ARTICLES } from '~/constants/articles'
import { SITE_URL } from '~/constants/seo'

// Articles are English only until a Persian version is written for each one.
defineI18nRoute({ locales: ['en'] })

definePageMeta({
    name: 'articles'
})

const articles = ARTICLES

const title = 'Notes and articles — Kourva'
const description =
    'Short pieces about the work: how Kourva started with Python and Telegram bots, what he builds now, and how this website was put together.'

const canonical = `${SITE_URL}/articles/`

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
                            numberOfItems: articles.length,
                            itemListElement: articles.map((article, index) => ({
                                '@type': 'ListItem',
                                position: index + 1,
                                name: article.title,
                                url: `${SITE_URL}/articles/${article.slug}/`
                            }))
                        }
                    },
                    {
                        '@type': 'BreadcrumbList',
                        '@id': `${canonical}#breadcrumb`,
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Kourva', item: `${SITE_URL}/` },
                            { '@type': 'ListItem', position: 2, name: 'Articles', item: canonical }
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

.entry-date {
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: 0.62rem;
    letter-spacing: var(--ls-wider, 0.15em);
    text-transform: uppercase;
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

.entry-title {
    margin-top: 10px;
}

.entry-desc {
    margin-top: 8px;
}

.entry-meta {
    display: block;
    margin-top: 12px;
    text-transform: uppercase;
    font-size: 0.62rem;
    letter-spacing: var(--ls-wider, 0.15em);
}
</style>
