<template>
    <div>
        <!-- Accent-red progress bar during client-side navigation. -->
        <NuxtLoadingIndicator color="#d71921" :height="2" />
        <!-- Content is always rendered: the splash below only covers it briefly,
             so crawlers and no-JS clients get the full page instead of "loading". -->
        <DefaultHeader />
        <slot />
        <DefaultFooter />

        <div v-if="splash" class="loading-container" aria-hidden="true">
            <DotMatrixLoading
                :label="$t('loading.label')"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import DefaultHeader from '~/components/layout/DefaultHeader.vue';
import DotMatrixLoading from '~/components/feedback/DotMatrixLoading.vue';
import DefaultFooter from '~/components/layout/DefaultFooter.vue';
import { buildStructuredData, SITE_URL } from '~/constants/seo';

const { locale, locales } = useI18n();

/**
 * Emits, for the active locale:
 *  - <html lang="fa-IR" dir="rtl">
 *  - <link rel="alternate" hreflang="…"> for all five locales + x-default
 *  - og:locale / og:locale:alternate
 * All URLs are absolute because i18n.baseUrl is set to the production origin.
 */
const localeHead = useLocaleHead({ addDirAttribute: true, addSeoAttributes: true });

const activeLanguage = computed(() => {
    const match = locales.value.find((l) => l.code === locale.value);
    return (match?.language as string) ?? locale.value;
});

/**
 * GitHub Pages only serves a directory at `<dir>/`: `/fa` answers with a 301 to
 * `/fa/`. Canonical, hreflang and sitemap.xml therefore all name the
 * trailing-slash URL, the one that returns 200. Pointing them at `/fa` made
 * Google follow a redirect away from the page's own canonical and drop the page
 * as a "Redirect error".
 */
const pageUrl = (href?: string) => {
    const absolute = !href
        ? `${SITE_URL}/`
        : href.startsWith('http') ? href : `${SITE_URL}${href.startsWith('/') ? href : `/${href}`}`;
    const url = new URL(absolute);
    // Assets (llms.txt, favicon) keep their filename; only page URLs get a slash.
    if (/\.[a-z0-9]+$/i.test(url.pathname)) return absolute;
    if (!url.pathname.endsWith('/')) url.pathname = `${url.pathname}/`;
    return url.toString();
};

/**
 * Canonical is read back from the self-referencing hreflang entry, so the
 * canonical and the hreflang for the same locale can never disagree about
 * the URL string (trailing slash, prefix, host).
 */
const canonical = computed(() => {
    const alternates = (localeHead.value.link ?? []).filter((l) => l.rel === 'alternate');
    const self = alternates.find((l) => (l as { hreflang?: string }).hreflang === activeLanguage.value);
    return pageUrl(self?.href);
});

const { t } = useI18n();
const pageTitle = computed(() => t('meta.title'));
const pageDescription = computed(() => t('meta.description'));

useHead(() => ({
    // Title and description come from the active locale, so searching your
    // name in Persian/Arabic/Russian/Turkish surfaces the matching version.
    title: pageTitle.value,
    htmlAttrs: localeHead.value.htmlAttrs,
    meta: [
        { name: 'description', content: pageDescription.value },
        { property: 'og:title', content: pageTitle.value },
        { property: 'og:description', content: pageDescription.value },
        { name: 'twitter:title', content: pageTitle.value },
        { name: 'twitter:description', content: pageDescription.value },
        ...(localeHead.value.meta ?? []),
        { property: 'og:url', content: canonical.value }
    ],
    link: [
        // Every hreflang entry must match the sitemap and answer 200 directly.
        ...(localeHead.value.link ?? []).map((l) => ({ ...l, href: pageUrl(l.href) })),
        { rel: 'canonical', href: canonical.value }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(buildStructuredData(locale.value))
        }
    ]
}));

const splash = ref<boolean>(true);

// 400ms instead of 1000ms: the overlay still hides the first paint, and every
// extra frame here is LCP debt on mobile.
onMounted(() => {
    const timer = setTimeout(() => splash.value = false, 400)
    onBeforeUnmount(() => clearTimeout(timer))
})

</script>

<style scoped>
.loading-container {
    position: fixed;
    inset: 0;
    z-index: 500;
    width: 100vw;
    height: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-bg);
    animation: splash-out 180ms var(--ease-out, ease-out) 220ms forwards;
}

@keyframes splash-out {
    to {
        opacity: 0;
        visibility: hidden;
    }
}

@media (prefers-reduced-motion: reduce) {
    .loading-container {
        animation: none;
    }
}
</style>
