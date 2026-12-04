<template>
    <article
        class="ncard"
        :class="[sizeClass, variantClass]"
        :style="minHeight ? { minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight } : undefined"
    >
        <!-- The liquid-glass displacement filter lives once in app.vue: every
             NCard used to inline its own copy, which meant a duplicated DOM id
             per card and the same feTurbulence redefined on each one. -->
        <slot />
    </article>
</template>

<script setup lang="ts">
type Size =
    | 'wide'
    | 'left'
    | 'right'
    | 'cell'
    | 'third'
    | 'thin'
    | 'grow'
    | 'half'
    | 'badges'

type Variant =
    | 'default'
    | 'accent'
    | 'alert'
    | 'dotted'
    | 'dotted-red'
    | 'dot-red'
    | 'liquid-glass'

const props = withDefaults(defineProps<{
    size?: Size
    variant?: Variant
    minHeight?: number | string
}>(), {
    size: 'wide',
    variant: 'default'
})

const sizeClass = computed(() => `ncard-${props.size}`)
const variantClass = computed(() => [
    props.variant === 'default' ? '' : `ncard-${props.variant}`,
    props.variant === 'liquid-glass' ? 'ncard-liquid' : '',
])
</script>

<style scoped>
.ncard {
    background: oklch(from var(--color-bg-elevated) l c h);
    border: 1px solid var(--color-border);
    border-radius: 24px;
    padding: var(--space-6);
    position: relative;
}

.ncard-liquid {
    background: oklch(from var(--color-bg-elevated) l c h / 0.5);
    /* No url(#...) form here: no browser implements SVG filter references in
       backdrop-filter, and the CSS minifier keeps only the last declaration of
       a property, so a url() line silently removed the blur and the card had
       no glass at all. blur + saturate is the version that actually renders. */
    /* Only the standard property: writing both made the build collapse the
       pair to -webkit-backdrop-filter alone, and the standard one was gone. */
    backdrop-filter: url(#liquid-glass) saturate(180%) brightness(0.7);
}

@supports not (backdrop-filter: blur(2px)) {
    .ncard-liquid {
        background: var(--color-bg-elevated);
    }
}

@media (prefers-reduced-transparency: reduce) {
    .ncard-liquid {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: var(--color-bg-elevated);
    }
}

.ncard-wide { width: 100%; min-height: 100px; }
.ncard-left { width: 280px; min-height: 100px; }
.ncard-right { flex: 1; min-height: 100px; }
.ncard-cell { min-height: 160px; }
.ncard-third { flex: 1; min-height: 100px; }
.ncard-thin { width: 250px; min-height: 100px; }
.ncard-grow { flex: 1; min-height: 100px; }
.ncard-half { flex: 1; min-height: 100px; }
.ncard-badges { width: fit-content; min-width: 100px; height: fit-content; }

.ncard-accent {
    border-color: var(--color-accent);
}

.ncard-accent::before,
.ncard-dot-red::before {
    content: '';
    position: absolute;
    top: 16px;
    right: 16px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
}

.ncard-alert {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: #ffffff;
}

.ncard-dotted {
    background-image: radial-gradient(
        circle,
        var(--color-border) 1px,
        transparent 1px
    );
    background-size: 16px 16px;
    background-color: var(--color-bg-elevated);
}

.ncard-dotted-red {
    background-image: radial-gradient(
        circle,
        rgba(215, 25, 33, 0.35) 1px,
        transparent 1px
    );
    background-size: 16px 16px;
    background-color: var(--color-bg-elevated);
    border-color: var(--color-accent);
}

</style>