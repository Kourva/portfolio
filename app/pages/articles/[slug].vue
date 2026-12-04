<template>
    <main class="article-page">
        <div class="container">
            <NuxtLink to="/articles/" class="back mono">← All articles</NuxtLink>

            <NLayout direction="v">
                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="mono" color="muted">
                        {{ article.dateLabel }} · {{ article.readingTime }}
                    </NTitle>
                    <NTitle tag="h1" variant="dot" style="margin-top: 12px">{{ article.title }}</NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 12px">
                        {{ article.description }}
                    </NTitle>
                </NCard>

                <NBridge direction="v" />

                <!-- Sections are cards joined by bridges, so the article keeps the
                     same visual grammar as the homepage. They stay on the plain
                     surface: alternating textures under long paragraphs is noise. -->
                <template v-for="(block, index) in article.blocks" :key="block.heading">
                    <NCard size="wide">
                        <section class="block">
                            <h2 class="block-heading">{{ block.heading }}</h2>
                            <p
                                v-for="(paragraph, pIndex) in block.paragraphs"
                                :key="pIndex"
                                class="paragraph"
                            >
                                {{ paragraph }}
                            </p>
                        </section>
                    </NCard>

                    <NBridge v-if="index < article.blocks.length - 1" direction="v" />
                </template>

                <NBridge direction="v" />

                <NCard size="wide">
                    <NTitle tag="span" variant="mono" color="muted">
                        Written by Sahand Farazmehr (Kourva), {{ article.dateLabel }}
                    </NTitle>
                    <ul class="tags">
                        <li v-for="tag in article.tags" :key="tag">{{ tag }}</li>
                    </ul>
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
import { articleBySlug } from '~/constants/articles'
import { SITE_URL } from '~/constants/seo'

defineI18nRoute({ locales: ['en'] })

definePageMeta({
    name: 'article'
})

const route = useRoute()
const article = articleBySlug(String(route.params.slug))

if (!article) {
    throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
}

const canonical = `${SITE_URL}/articles/${article.slug}/`

useHead(() => ({
    title: `${article.title} — Kourva`,
    meta: [
        { name: 'description', content: article.description },
        { property: 'og:title', content: article.title },
        { property: 'og:description', content: article.description },
        { property: 'og:type', content: 'article' },
        { property: 'article:published_time', content: article.date },
        { name: 'twitter:title', content: article.title },
        { name: 'twitter:description', content: article.description }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'BlogPosting',
                        '@id': `${canonical}#article`,
                        headline: article.title,
                        description: article.description,
                        datePublished: article.date,
                        dateModified: article.date,
                        inLanguage: 'en-US',
                        url: canonical,
                        keywords: article.tags.join(', '),
                        mainEntityOfPage: { '@id': canonical },
                        author: { '@id': `${SITE_URL}/#person` },
                        publisher: { '@id': `${SITE_URL}/#organization` }
                    },
                    {
                        '@type': 'WebPage',
                        '@id': canonical,
                        url: canonical,
                        name: article.title,
                        description: article.description,
                        inLanguage: 'en-US',
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${SITE_URL}/#person` },
                        breadcrumb: { '@id': `${canonical}#breadcrumb` }
                    },
                    {
                        '@type': 'BreadcrumbList',
                        '@id': `${canonical}#breadcrumb`,
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Kourva', item: `${SITE_URL}/` },
                            { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles/` },
                            { '@type': 'ListItem', position: 3, name: article.title, item: canonical }
                        ]
                    }
                ]
            })
        }
    ]
}))
</script>

<style scoped>
.article-page {
    padding-block: var(--space-16);
}

.container {
    display: flex;
    flex-direction: column;
    gap: var(--space-8);
    max-width: 820px;
    margin-inline: auto;
    padding-inline: var(--container-padding, 20px);
}

.back {
    align-self: flex-start;
    font-size: var(--fs-xs, 0.75rem);
    letter-spacing: var(--ls-wider, 0.15em);
    text-transform: uppercase;
    color: var(--color-text-muted);
    text-decoration: none;
    transition: color var(--duration-fast) var(--ease-out);
}

.back:hover {
    color: var(--color-accent);
}

.block {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
}

.block-heading {
    font-family: var(--font-display, 'NType82');
    font-size: var(--fs-xl, 1.25rem);
    font-weight: 400;
    letter-spacing: var(--ls-tight, -0.02em);
    text-transform: uppercase;
    color: var(--color-text);
}

.paragraph {
    font-family: var(--font-body, 'Geist');
    font-size: var(--fs-base, 1rem);
    line-height: 1.75;
    color: var(--color-text-secondary);
}

.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
    padding: 0;
    margin: var(--space-4) 0 0;
}

.tags li {
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: 0.62rem;
    letter-spacing: var(--ls-wider, 0.15em);
    text-transform: uppercase;
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    border-radius: 999px;
    padding: 4px 10px;
}
</style>
