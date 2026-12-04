<template>
    <main class="project-page">
        <div class="container">
            <NuxtLink :to="backHref" class="back mono">← {{ $t('projectPage.back') }}</NuxtLink>

            <NLayout direction="v">
                <NCard size="wide" variant="dotted">
                    <NTitle tag="span" variant="mono" color="muted">
                        {{ $t(`projects.${project.key}.mono`) }}
                    </NTitle>
                    <NTitle tag="h1" variant="dot" style="margin-top: 12px">{{ project.name }}</NTitle>
                    <NTitle tag="h2" variant="h4" style="margin-top: 8px">
                        {{ $t(`projects.${project.key}.title`) }}
                    </NTitle>
                    <NTitle tag="p" variant="body" color="secondary" style="margin-top: 12px">
                        {{ $t(`projects.${project.key}.body`) }}
                    </NTitle>

                    <div class="buttons">
                        <NButton
                            v-for="link in project.links"
                            :key="link.href"
                            tag="a"
                            :href="link.href"
                            target="_blank"
                            rel="noopener noreferrer"
                            :label="$t(link.labelKey)"
                            variant="primary"
                        />
                        <NButton
                            v-if="!project.links.length"
                            :label="$t(`projects.${project.key}.cta`)"
                            variant="default"
                            disabled
                        />
                    </div>
                </NCard>

                <NBridge direction="v" />

                <NCard size="wide">
                    <NTitle tag="span" variant="overline" color="muted">
                        {{ $t('projectPage.features') }}
                    </NTitle>
                    <ul class="project-features">
                        <li v-for="n in project.features" :key="n">
                            {{ $t(`projects.${project.key}.f${n}`) }}
                        </li>
                    </ul>
                </NCard>

                <template v-if="project.image">
                    <NBridge direction="v" />
                    <NCard size="wide" variant="dotted">
                        <NImage
                            :src="project.image.src"
                            :alt="project.image.alt"
                            :width="project.image.width"
                            :height="project.image.height"
                            ratio="auto"
                            loading="eager"
                        />
                    </NCard>
                </template>

                <NBridge direction="v" />

                <!-- Every project page links to its siblings: without this the
                     only route onward is the list page, which is a dead end for
                     a crawler and a dead end for a reader too. -->
                <NCard size="wide">
                    <NTitle tag="span" variant="overline" color="muted">
                        {{ $t('projectPage.other') }}
                    </NTitle>
                    <ul class="others">
                        <li v-for="other in others" :key="other.slug">
                            <a :href="projectHref(other.slug)">
                                <span class="others-name">{{ other.name }}</span>
                                <span class="others-title">
                                    {{ $t(`projects.${other.key}.title`) }}
                                </span>
                            </a>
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
import NImage from '~/components/nothing/NImage.vue'
import NLayout from '~/components/nothing/NLayout.vue'
import NTitle from '~/components/nothing/NTitle.vue'
import { LOCALE_SEO, SITE_URL } from '~/constants/seo'
import { PROJECTS, projectBySlug } from '~/constants/projects'

definePageMeta({
    name: 'project'
})

const route = useRoute()
const project = projectBySlug(String(route.params.slug))

if (!project) {
    throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const { t, locale } = useI18n()
const localePath = useLocalePath()

/** GitHub Pages 301s a directory without its slash, so every link carries it. */
const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

const backHref = computed(() => withSlash(localePath('/projects')))
const projectHref = (slug: string) => withSlash(localePath(`/projects/${slug}`))
const others = computed(() => PROJECTS.filter((item) => item.slug !== project.slug))
const canonical = computed(() => `${SITE_URL}${withSlash(localePath(`/projects/${project.slug}`))}`)

const projectTitle = computed(() => `${project.name} — ${t(`projects.${project.key}.title`)}`)
const projectDescription = computed(() => {
    const body = t(`projects.${project.key}.body`)
    return body.length > 160 ? `${body.slice(0, 157).trimEnd()}…` : body
})

const inLanguage = computed(() => LOCALE_SEO[String(locale.value)]?.lang ?? 'en-US')

useHead(() => ({
    title: projectTitle.value,
    meta: [
        { name: 'description', content: projectDescription.value },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: projectTitle.value },
        { property: 'og:description', content: projectDescription.value },
        { name: 'twitter:title', content: projectTitle.value },
        { name: 'twitter:description', content: projectDescription.value }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'SoftwareApplication',
                        // Stable id per project + locale, matching the page URL.
                        '@id': `${canonical.value}#software`,
                        name: project.name,
                        applicationCategory: project.category,
                        operatingSystem: project.operatingSystem,
                        // The external deployment when there is one; otherwise this
                        // page is the only public description of the project.
                        url: project.links[0]?.href ?? canonical.value,
                        description: t(`projects.${project.key}.body`),
                        inLanguage: inLanguage.value,
                        author: { '@id': `${SITE_URL}/#person` },
                        publisher: { '@id': `${SITE_URL}/#organization` }
                    },
                    {
                        '@type': 'WebPage',
                        '@id': canonical.value,
                        url: canonical.value,
                        name: projectTitle.value,
                        description: projectDescription.value,
                        inLanguage: inLanguage.value,
                        isPartOf: { '@id': `${SITE_URL}/#website` },
                        about: { '@id': `${canonical.value}#software` },
                        primaryImageOfPage: project.image
                            ? {
                                  '@type': 'ImageObject',
                                  url: `${SITE_URL}${project.image.src}`,
                                  width: project.image.width,
                                  height: project.image.height,
                                  caption: project.image.alt
                              }
                            : undefined,
                        breadcrumb: { '@id': `${canonical.value}#breadcrumb` }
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
                                name: project.name,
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
.project-page {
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

.project-features {
    margin-top: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.project-features li {
    position: relative;
    padding-left: 22px;
    font-family: var(--font-body, 'Geist');
    font-size: var(--fs-sm, 0.875rem);
    line-height: 1.5;
    color: var(--color-text-secondary);
}

.project-features li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.45em;
    width: 10px;
    height: 10px;
    background-image: radial-gradient(circle, var(--color-text-muted) 1px, transparent 1px);
    background-size: 3px 3px;
}

.project-features li:nth-child(odd)::before {
    background-image: radial-gradient(circle, var(--color-accent) 1px, transparent 1px);
}

.buttons {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 16px;
}

.buttons > * {
    max-width: 100%;
}

.others {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px var(--space-8);
    list-style: none;
    margin: var(--space-4) 0 0;
    padding: 0;
}

.others a {
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-decoration: none;
}

.others-name {
    font-family: var(--font-dot, 'Ndot');
    font-size: var(--fs-lg, 1.125rem);
    letter-spacing: var(--ls-tight, -0.02em);
    text-transform: uppercase;
    color: var(--color-text);
    transition: color var(--duration-fast, 150ms) var(--ease-out);
}

.others-title {
    font-family: var(--font-body, 'Geist');
    font-size: var(--fs-sm, 0.875rem);
    color: var(--color-text-muted);
}

.others a:hover .others-name,
.others a:focus-visible .others-name {
    color: var(--color-accent);
}

.others a:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
}

@media (max-width: 640px) {
    .others {
        grid-template-columns: 1fr;
    }
}
</style>
