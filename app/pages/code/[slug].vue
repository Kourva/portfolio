<template>
    <main class="repo-page">
        <div class="container">
            <NuxtLink to="/code/" class="back mono">← All repositories</NuxtLink>

            <NLayout direction="v">
                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="mono" color="muted">
                        {{ repo.language }} · {{ repo.stars }} ★
                    </NTitle>
                    <NTitle tag="h1" variant="dot" style="margin-top: 12px">{{ repo.name }}</NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 12px">
                        {{ repo.description }}
                    </NTitle>
                    <div class="buttons">
                        <NButton
                            tag="a"
                            :href="repo.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            label="Open on GitHub"
                            variant="primary"
                        />
                    </div>
                </NCard>

                <NBridge direction="v" />

                <NCard size="wide">
                    <NTitle tag="span" variant="overline" color="muted">What is inside</NTitle>
                    <ul class="facts">
                        <li v-for="fact in repo.facts" :key="fact">{{ fact }}</li>
                    </ul>
                </NCard>

                <NBridge direction="v" />

                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="overline" color="muted">Details</NTitle>
                    <dl class="details">
                        <div>
                            <dt>Language</dt>
                            <dd>{{ repo.language }}</dd>
                        </div>
                        <div>
                            <dt>Stars</dt>
                            <dd>{{ repo.stars }}</dd>
                        </div>
                        <div>
                            <dt>Last push</dt>
                            <dd>{{ repo.updated }}</dd>
                        </div>
                        <div>
                            <dt>Source</dt>
                            <dd>
                                <a :href="repo.url" target="_blank" rel="noopener noreferrer">
                                    {{ repo.url.replace('https://', '') }}
                                </a>
                            </dd>
                        </div>
                    </dl>
                </NCard>

                <NBridge direction="v" />

                <NCard size="wide" variant="accent">
                    <NTitle tag="span" variant="overline" color="muted">Other repositories</NTitle>
                    <ul class="others">
                        <li v-for="other in others" :key="other.slug">
                            <a :href="`/code/${other.slug}/`">{{ other.name }}</a>
                        </li>
                    </ul>
                </NCard>
            </NLayout>
        </div>
    </main>
</template>

<script setup lang="ts">
import NBridge from '~/components/nothing/NBridge.vue'
import NButton from '~/components/nothing/NButton.vue'
import NCard from '~/components/nothing/NCard.vue'
import NLayout from '~/components/nothing/NLayout.vue'
import NTitle from '~/components/nothing/NTitle.vue'
import { REPOS, repoBySlug } from '~/constants/repos'
import { SITE_URL } from '~/constants/seo'

defineI18nRoute({ locales: ['en'] })

definePageMeta({
    name: 'repo'
})

const route = useRoute()
const repo = repoBySlug(String(route.params.slug))

if (!repo) {
    throw createError({ statusCode: 404, statusMessage: 'Repository not found', fatal: true })
}

const others = REPOS.filter((item) => item.slug !== repo.slug)
const canonical = `${SITE_URL}/code/${repo.slug}/`

useHead(() => ({
    title: `${repo.name} — Kourva`,
    meta: [
        { name: 'description', content: repo.description.slice(0, 158) },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: `${repo.name} — Kourva` },
        { property: 'og:description', content: repo.description.slice(0, 158) },
        { name: 'twitter:title', content: `${repo.name} — Kourva` },
        { name: 'twitter:description', content: repo.description.slice(0, 158) }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'SoftwareSourceCode',
                        '@id': `${canonical}#source`,
                        name: repo.name,
                        description: repo.description,
                        codeRepository: repo.url,
                        url: canonical,
                        programmingLanguage: repo.language,
                        inLanguage: 'en-US',
                        author: { '@id': `${SITE_URL}/#person` }
                    },
                    {
                        '@type': 'WebPage',
                        '@id': canonical,
                        url: canonical,
                        name: `${repo.name} — Kourva`,
                        description: repo.description.slice(0, 158),
                        inLanguage: 'en-US',
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${canonical}#source` },
                        breadcrumb: { '@id': `${canonical}#breadcrumb` }
                    },
                    {
                        '@type': 'BreadcrumbList',
                        '@id': `${canonical}#breadcrumb`,
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Kourva', item: `${SITE_URL}/` },
                            { '@type': 'ListItem', position: 2, name: 'Code', item: `${SITE_URL}/code/` },
                            { '@type': 'ListItem', position: 3, name: repo.name, item: canonical }
                        ]
                    }
                ]
            })
        }
    ]
}))
</script>

<style scoped>
.repo-page {
    padding-block: var(--space-16);
}

.container {
    display: flex;
    flex-direction: column;
    gap: var(--space-8);
    max-width: var(--container-max, 1200px);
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

.buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 16px;
}

.facts {
    margin-top: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.facts li {
    position: relative;
    padding-left: 22px;
    font-family: var(--font-body, 'Geist');
    font-size: var(--fs-sm, 0.875rem);
    line-height: 1.5;
    color: var(--color-text-secondary);
}

.facts li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.45em;
    width: 10px;
    height: 10px;
    background-image: radial-gradient(circle, var(--color-accent) 1px, transparent 1px);
    background-size: 3px 3px;
}

.details {
    margin: var(--space-4) 0 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-4) var(--space-8);
}

.details div {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.details dt {
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: 0.62rem;
    letter-spacing: var(--ls-wider, 0.15em);
    text-transform: uppercase;
    color: var(--color-text-muted);
}

.details dd {
    margin: 0;
    font-family: var(--font-body, 'Geist');
    font-size: var(--fs-sm, 0.875rem);
    color: var(--color-text);
    overflow-wrap: anywhere;
}

.details a {
    color: var(--color-text-secondary);
    text-decoration: none;
    border-bottom: 1px solid var(--color-border-strong);
}

.details a:hover {
    color: var(--color-accent);
    border-color: var(--color-accent);
}

.others {
    margin-top: var(--space-4);
    display: flex;
    flex-wrap: wrap;
    gap: 10px 20px;
    list-style: none;
    padding: 0;
}

.others a {
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: var(--fs-xs, 0.75rem);
    letter-spacing: var(--ls-wide, 0.05em);
    text-transform: uppercase;
    color: var(--color-text-secondary);
    text-decoration: none;
}

.others a:hover {
    color: var(--color-accent);
}

@media (max-width: 640px) {
    .details {
        grid-template-columns: 1fr;
    }
}
</style>
