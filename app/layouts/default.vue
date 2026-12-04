<template>
    <div>
        <NuxtLoadingIndicator color="#d71921" :height="2" />
        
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

const localeHead = useLocaleHead({ addDirAttribute: true, addSeoAttributes: true });

const activeLanguage = computed(() => {
    const match = locales.value.find((l) => l.code === locale.value);
    return (match?.language as string) ?? locale.value;
});

const pageUrl = (href?: string) => {
    const absolute = !href
        ? `${SITE_URL}/`
        : href.startsWith('http') ? href : `${SITE_URL}${href.startsWith('/') ? href : `/${href}`}`;
    const url = new URL(absolute);
    if (/\.[a-z0-9]+$/i.test(url.pathname)) return absolute;
    if (!url.pathname.endsWith('/')) url.pathname = `${url.pathname}/`;
    return url.toString();
};

const canonical = computed(() => {
    const alternates = (localeHead.value.link ?? []).filter((l) => l.rel === 'alternate');
    const self = alternates.find((l) => (l as { hreflang?: string }).hreflang === activeLanguage.value);
    return pageUrl(self?.href);
});

const { t } = useI18n();
const route = useRoute();

/**
 * Only the homepage declares the profile <head> and the Person/Organization
 * graph. Sub-pages (each project) bring their own title, description and
 * structured data; emitting the homepage set there too would put two
 * competing descriptions and two ProfilePage nodes on the same URL.
 */
const isHome = computed(() => {
    const path = route.path.replace(/\/+$/, '');
    return path === '' || locales.value.some((l) => `/${l.code}` === path);
});

const pageTitle = computed(() => t('meta.title'));
const pageDescription = computed(() => t('meta.description'));

useHead(() => ({
    ...(isHome.value ? { title: pageTitle.value } : {}),
    htmlAttrs: localeHead.value.htmlAttrs,
    meta: [
        ...(isHome.value
            ? [
                  { name: 'description', content: pageDescription.value },
                  { property: 'og:type', content: 'profile' },
                  { property: 'og:title', content: pageTitle.value },
                  { property: 'og:description', content: pageDescription.value },
                  { name: 'twitter:title', content: pageTitle.value },
                  { name: 'twitter:description', content: pageDescription.value }
              ]
            : []),
        ...(localeHead.value.meta ?? []),
        { property: 'og:url', content: canonical.value }
    ],
    link: [
        ...(localeHead.value.link ?? []).map((l) => ({ ...l, href: pageUrl(l.href) })),
        { rel: 'canonical', href: canonical.value }
    ],
    script: isHome.value
        ? [
              {
                  type: 'application/ld+json',
                  innerHTML: JSON.stringify(buildStructuredData(locale.value, canonical.value))
              }
          ]
        : []
}));

const splash = ref<boolean>(true);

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
