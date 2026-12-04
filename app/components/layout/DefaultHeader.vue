<template>
    <header class="portfolio-header">
        <div class="header-inner">
            <NuxtLink to="/" class="brand">
                <span class="brand-name">{{ $t('header.title') }}</span>
                <span class="brand-role overline">{{ $t('header.role') }}</span>
            </NuxtLink>

            <!-- All six links in one row, evenly spaced, no 3 + 3 grouping.
                 The three sections carry an active state; contact links do not. -->
            <nav class="nav-row" :aria-label="$t('menu.open')">
                <a
                    v-for="item in navItems"
                    :key="item.key"
                    :href="item.href"
                    class="nav-link mono"
                    :class="{ 'nav-link--active': isActive(item.key) }"
                    :target="item.external ? '_blank' : undefined"
                    :rel="item.external ? 'noopener noreferrer' : undefined"
                    :aria-label="item.label"
                    :title="item.label"
                    :aria-current="isActive(item.key) ? 'page' : undefined"
                >
                    <svg
                        class="nav-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        v-html="item.icon"
                    />
                    <span class="nav-text">{{ item.label }}</span>
                </a>
            </nav>

            <!-- Mobile: one button instead of six icons in the pill. -->
            <button
                class="menu-toggle"
                type="button"
                aria-controls="header-menu"
                :aria-expanded="menuOpen ? 'true' : 'false'"
                :aria-label="menuOpen ? $t('menu.close') : $t('menu.open')"
                @click="menuOpen = !menuOpen"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                >
                    <template v-if="menuOpen">
                        <path d="M6 6l12 12" />
                        <path d="M18 6L6 18" />
                    </template>
                    <template v-else>
                        <path d="M3 6h18" />
                        <path d="M3 12h18" />
                        <path d="M3 18h18" />
                    </template>
                </svg>
            </button>
        </div>

        <nav v-show="menuOpen" id="header-menu" class="header-menu" :aria-label="$t('menu.open')">
            <a
                v-for="item in navItems"
                :key="item.key"
                :href="item.href"
                class="menu-item"
                :class="{ 'menu-item--active': isActive(item.key) }"
                :target="item.external ? '_blank' : undefined"
                :rel="item.external ? 'noopener noreferrer' : undefined"
                :aria-current="isActive(item.key) ? 'page' : undefined"
                @click="menuOpen = false"
            >
                <svg
                    class="menu-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    v-html="item.icon"
                />
                <span class="menu-label">{{ item.label }}</span>
            </a>
        </nav>
    </header>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

/** GitHub Pages 301s a directory without its slash, so links carry it. */
const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`)

// The two English-only sections must not go through localePath: that would
// point a Persian page at /fa/code/ and 404.
const sections = computed(() => [
    {
        key: 'work',
        label: t('nav.work'),
        href: withSlash(localePath('/projects')),
        icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>'
    },
    {
        key: 'code',
        label: t('nav.code'),
        href: '/code/',
        icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'
    },
    {
        key: 'writing',
        label: t('nav.writing'),
        href: '/articles/',
        icon: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'
    }
])

const links = [
    {
        key: '',
        label: 'GitHub',
        href: 'https://github.com/kourva',
        icon: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>'
    },
    {
        key: '',
        label: 'Email',
        href: 'mailto:realkourva@proton.me',
        icon: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'
    },
    {
        key: '',
        label: 'Telegram',
        href: 'https://t.me/k0urv4',
        icon: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>'
    }
]

const navItems = computed(() => [
    ...sections.value.map((item) => ({ ...item, external: false })),
    ...links.map((link) => ({ ...link, external: true }))
])

/**
 * Which section is open. Locale prefixes (/fa/projects/) keep the same
 * segment, so matching on the segment is enough for all five languages.
 */
const activeKey = computed(() => {
    const path = route.path
    if (path.includes('/projects')) return 'work'
    if (path.includes('/code')) return 'code'
    if (path.includes('/articles')) return 'writing'
    return ''
})

// Contact links carry an empty key, which must never count as active.
const isActive = (key: string) => key !== '' && key === activeKey.value

const menuOpen = ref(false)

// A menu left open across a navigation would cover the new page.
watch(() => route.fullPath, () => {
    menuOpen.value = false
})

const onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') menuOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.portfolio-header {
    position: sticky;
    top: 0;
    z-index: var(--z-sticky, 200);
    background: var(--color-bg);
    border-bottom: 1px solid var(--color-border);
    padding: 1rem 0;
    transition: padding var(--duration-fast) var(--ease-out),
                background var(--duration-fast) var(--ease-out),
                border-color var(--duration-fast) var(--ease-out);
}

.header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--header-height, 64px);
    max-width: var(--container-max, 1200px);
    margin: 0 auto;
    padding-inline: var(--container-padding, 20px);
}

.brand { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.brand-name {
    font-family: 'NDot';
    font-size: var(--fs-3xl, 1.25rem);
    font-weight: 700;
    letter-spacing: var(--ls-tight, -0.02em);
    text-transform: uppercase;
    color: var(--color-text);
    line-height: 1;
}
.brand-role {
    font-size: 12px;
    letter-spacing: var(--ls-widest, 0.3em);
    color: var(--color-accent);
}

/* One row, one gap: no 3 + 3 split. */
.nav-row {
    display: flex;
    align-items: center;
    gap: var(--space-6, 1.5rem);
}

.nav-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: var(--fs-xs, 0.75rem);
    font-weight: 500;
    letter-spacing: var(--ls-wider, 0.15em);
    text-transform: uppercase;
    color: var(--color-text-secondary);
    transition: color var(--duration-fast, 150ms) var(--ease-out);
    position: relative;
    white-space: nowrap;
}
.nav-link:hover { color: var(--color-accent); }
.nav-link::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: -6px;
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: var(--color-accent);
    transform: translateX(-50%) scale(0);
    transition: transform var(--duration-fast, 150ms) var(--ease-out);
}
.nav-link:hover::after { transform: translateX(-50%) scale(1); }

/* Current section: accent text and a permanent dot. */
.nav-link--active { color: var(--color-accent); }
.nav-link--active::after { transform: translateX(-50%) scale(1); }

/* Icons are desktop decoration only; the mobile menu has its own. */
.nav-icon { display: none; }

.menu-toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border-radius: 999px;
    border: 1px solid transparent;
    background: transparent;
    color: var(--color-text);
    cursor: pointer;
    transition: background var(--duration-fast, 150ms) var(--ease-out),
                color var(--duration-fast, 150ms) var(--ease-out);
}
.menu-toggle:hover,
.menu-toggle:focus-visible {
    background: var(--color-bg-hover);
    color: var(--color-accent);
}
.menu-toggle svg { width: 18px; height: 18px; }

.header-menu {
    display: none;
    flex-direction: column;
    gap: 2px;
    padding: 8px;
    border: 1px solid var(--color-border);
    border-radius: 20px;
    background: var(--color-bg-surface);
    box-shadow: 0 16px 40px -20px rgba(0, 0, 0, 0.6);
}

.menu-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 14px;
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: var(--fs-xs, 0.75rem);
    font-weight: 500;
    letter-spacing: var(--ls-wider, 0.15em);
    text-transform: uppercase;
    color: var(--color-text-secondary);
    transition: background var(--duration-fast, 150ms) var(--ease-out),
                color var(--duration-fast, 150ms) var(--ease-out);
}
.menu-item:hover,
.menu-item:focus-visible {
    background: var(--color-bg-hover);
    color: var(--color-text);
}
.menu-item--active {
    color: var(--color-accent);
    background: var(--color-bg-hover);
}
.menu-icon { width: 16px; height: 16px; flex-shrink: 0; color: inherit; }

/* Six links plus the role line leave no air on a narrow laptop, and the role
   is decoration: drop it before the row starts touching the brand. */
@media (max-width: 900px) {
    .brand-role { display: none; }
}

/* ── Mobile: floating pill with one menu button ── */
@media (max-width: 768px) {
    .portfolio-header {
        padding: 10px 12px;
        background: transparent;
        border-bottom: none;
    }

    .header-inner {
        height: 56px;
        padding: 0 10px 0 16px;
        border-radius: 999px;
        background: var(--color-bg-surface);
        border: 1px solid var(--color-border);
        box-shadow:
            0 4px 20px -8px rgba(0, 0, 0, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }

    .brand-role { display: none; }
    .brand-name { font-size: 1rem; }

    /* The row collapses into the menu. */
    .nav-row { display: none; }

    .menu-toggle { display: inline-flex; }

    /* Anchored under the pill, full width of the header. */
    .header-menu {
        display: flex;
        position: absolute;
        top: calc(100% - 6px);
        inset-inline: 12px;
        z-index: calc(var(--z-sticky, 200) + 1);
    }
}

@media (max-width: 400px) {
    .header-inner { height: 52px; padding: 0 8px 0 14px; }
    .brand-name { font-size: 0.95rem; }
    .menu-toggle { width: 34px; height: 34px; }
    .menu-item { padding: 11px 12px; }
}
</style>
