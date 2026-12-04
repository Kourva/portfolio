<template>
    <main class="list-page">
        <div class="container">
            <NLayout direction="v">
                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="overline" color="muted">
                        {{ $t('projects.title') }}
                    </NTitle>
                    <NTitle tag="h1" variant="dot" style="margin-top: 12px">
                        {{ $t('projectsList.heading') }}
                    </NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 12px">
                        {{ $t('projectsList.body') }}
                    </NTitle>
                </NCard>

                <NBridge direction="v" />

                <!-- Same card-and-bridge rhythm as the homepage: each entry is a
                     real NCard, and odd ones take the dotted texture so the stack
                     reads as a sequence instead of a grey table of rows. -->
                <template v-for="(project, index) in projects" :key="project.slug">
                    <a class="entry" :href="projectHref(project.slug)">
                        <NCard size="wide" :variant="index % 2 === 0 ? 'dotted' : 'default'">
                            <div class="entry-head">
                                <span class="entry-index">{{ String(index + 1).padStart(2, '0') }}</span>
                                <span class="entry-arrow" aria-hidden="true">→</span>
                            </div>
                            <NTitle tag="h2" variant="dot" class="entry-name">{{ project.name }}</NTitle>
                            <NTitle tag="p" variant="body" color="secondary" class="entry-title">
                                {{ $t(`projects.${project.key}.title`) }}
                            </NTitle>
                            <NTitle tag="span" variant="mono" color="muted" class="entry-mono">
                                {{ $t(`projects.${project.key}.mono`) }}
                            </NTitle>
                        </NCard>
                    </a>

                    <NBridge v-if="index < projects.length - 1" direction="v" />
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
import { PROJECTS } from '~/constants/projects'
import { LOCALE_SEO, SITE_URL } from '~/constants/seo'

definePageMeta({
    name: 'projects'
})

const projects = PROJECTS
const localePath = useLocalePath()
const { t, locale } = useI18n()

/** GitHub Pages 301s a directory without its slash, so every URL carries it. */
const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

const projectHref = (slug: string) => withSlash(localePath(`/projects/${slug}`))

const canonical = computed(() => `${SITE_URL}${withSlash(localePath('/projects'))}`)
const inLanguage = computed(() => LOCALE_SEO[String(locale.value)]?.lang ?? 'en-US')
const pageTitle = computed(() => `${t('projectsList.heading')} — Kourva`)

// The layout only owns the homepage <head>; every other page declares its own.
// The ItemList repeats the same order as the list below, so the page and its
// markup describe one list rather than two.
useHead(() => ({
    title: pageTitle.value,
    meta: [
        { name: 'description', content: t('projectsList.body') },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: pageTitle.value },
        { property: 'og:description', content: t('projectsList.body') },
        { name: 'twitter:title', content: pageTitle.value },
        { name: 'twitter:description', content: t('projectsList.body') }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'CollectionPage',
                        '@id': canonical.value,
                        url: canonical.value,
                        name: pageTitle.value,
                        description: t('projectsList.body'),
                        inLanguage: inLanguage.value,
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${SITE_URL}/#person` },
                        breadcrumb: { '@id': `${canonical.value}#breadcrumb` },
                        mainEntity: {
                            '@type': 'ItemList',
                            numberOfItems: projects.length,
                            itemListElement: projects.map((project, index) => ({
                                '@type': 'ListItem',
                                position: index + 1,
                                name: project.name,
                                url: `${SITE_URL}${projectHref(project.slug)}`
                            }))
                        }
                    },
                    {
                        '@type': 'BreadcrumbList',
                        '@id': `${canonical.value}#breadcrumb`,
                        itemListElement: [
                            {
                                '@type': 'ListItem',
                                position: 1,
                                name: 'Kourva',
                                item: `${SITE_URL}/`
                            },
                            {
                                '@type': 'ListItem',
                                position: 2,
                                name: t('projects.title'),
                                item: canonical.value
                            }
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
