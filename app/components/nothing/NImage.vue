<template>
    <figure
        class="nimage"
        :class="[variantClass, ratioClass, { 'nimage--round': round }]"
    >
        <div class="nimage__frame">
            <img
                v-if="src"
                :src="src"
                :alt="alt"
                :width="width"
                :height="height"
                :loading="loading"
                :decoding="decoding"
                class="nimage__img"
                draggable="false"
            />

            <div v-else class="nimage__placeholder" aria-hidden="true">
                <span class="nimage__placeholder-dot" />
                <span class="nimage__placeholder-text">{{ placeholder }}</span>
            </div>

            <slot name="overlay" />

            <div v-if="badge || $slots.badge" class="nimage__badge">
                <slot name="badge">{{ badge }}</slot>
            </div>
        </div>

        <figcaption v-if="caption || $slots.caption" class="nimage__caption">
            <slot name="caption">
                <span class="nimage__caption-text">{{ caption }}</span>
            </slot>
        </figcaption>
    </figure>
</template>

<script setup lang="ts">
type Variant = 'default' | 'dotted' | 'accent' | 'dotted-red' | 'plain'
type Ratio = 'square' | 'video' | 'wide' | 'portrait' | 'auto'

const props = withDefaults(defineProps<{
    src?: string
    alt?: string
    /** Intrinsic size, so the browser reserves space and lazy images cause no CLS. */
    width?: number
    height?: number
    caption?: string
    badge?: string
    placeholder?: string
    variant?: Variant
    ratio?: Ratio
    round?: boolean
    loading?: 'lazy' | 'eager'
    decoding?: 'async' | 'sync' | 'auto'
}>(), {
    src: undefined,
    alt: '',
    width: undefined,
    height: undefined,
    caption: '',
    badge: '',
    placeholder: 'NO SIGNAL',
    variant: 'default',
    ratio: 'video',
    round: false,
    loading: 'lazy',
    decoding: 'async',
})

const variantClass = computed(() => `nimage-${props.variant}`)
const ratioClass = computed(() => `nimage-ratio-${props.ratio}`)
</script>

<style scoped>
.nimage {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-3, 12px);
    width: 100%;
}

.nimage__frame {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: 16px;
    background: var(--color-bg-elevated);
    border: 1px solid var(--color-border);
    isolation: isolate;
    transition:
        border-color var(--duration-fast, 150ms) var(--ease-out),
        transform var(--duration-fast, 150ms) var(--ease-out),
        box-shadow var(--duration-fast, 150ms) var(--ease-out);
}

.nimage--round .nimage__frame {
    border-radius: 50%;
    aspect-ratio: 1 / 1;
}

.nimage__img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    user-select: none;
    -webkit-user-drag: none;
    transition: transform 400ms var(--ease-out, ease-out);
}

.nimage:hover .nimage__img {
    transform: scale(1.03);
}

/* Aspect ratios */
.nimage-ratio-square .nimage__frame { aspect-ratio: 1 / 1; }
.nimage-ratio-video .nimage__frame { aspect-ratio: 16 / 9; }
.nimage-ratio-wide .nimage__frame { aspect-ratio: 21 / 9; }
.nimage-ratio-portrait .nimage__frame { aspect-ratio: 3 / 4; }
.nimage-ratio-auto .nimage__frame { aspect-ratio: auto; }

/* Placeholder */
.nimage__placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: 0.65rem;
    letter-spacing: var(--ls-widest, 0.3em);
    text-transform: uppercase;
    color: var(--color-text-muted);
    background-image: radial-gradient(
        circle,
        var(--color-border) 1px,
        transparent 1px
    );
    background-size: 16px 16px;
}

.nimage__placeholder-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-accent) 20%, transparent);
    animation: nimage-pulse 2s ease-in-out infinite;
}

@keyframes nimage-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.85); }
}

/* Badge */
.nimage__badge {
    position: absolute;
    top: 10px;
    inset-inline-end: 10px;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 22px;
    height: 22px;
    padding: 0 8px;
    border-radius: 999px;
    background: var(--color-bg);
    color: var(--color-text);
    border: 1px solid var(--color-border);
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: var(--ls-wide, 0.05em);
    text-transform: uppercase;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

/* Caption */
.nimage__caption {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono, 'Lettera Mono');
    font-size: var(--fs-xs, 0.75rem);
    letter-spacing: var(--ls-wide, 0.05em);
    color: var(--color-text-muted);
    text-transform: uppercase;
}

.nimage__caption::before {
    content: '';
    width: 6px;
    height: 1px;
    background: var(--color-accent);
    flex-shrink: 0;
}

/* ── Variants ── */
.nimage-default .nimage__frame {
    background: var(--color-bg-elevated);
}

.nimage-plain .nimage__frame {
    border-color: transparent;
    background: transparent;
}

.nimage-accent .nimage__frame {
    border-color: var(--color-accent);
}

.nimage-dotted .nimage__frame {
    background-image: radial-gradient(
        circle,
        var(--color-border) 1px,
        transparent 1px
    );
    background-size: 16px 16px;
    background-color: var(--color-bg-elevated);
}

.nimage-dotted-red .nimage__frame {
    border-color: var(--color-accent);
    background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--color-accent) 35%, transparent) 1px,
        transparent 1px
    );
    background-size: 16px 16px;
    background-color: var(--color-bg-elevated);
}

/* Hover lift (skip on plain) */
.nimage:not(.nimage-plain):hover .nimage__frame {
    border-color: var(--color-accent);
    box-shadow: 0 8px 24px -12px color-mix(in srgb, var(--color-accent) 40%, transparent);
}

@media (prefers-reduced-motion: reduce) {
    .nimage__img,
    .nimage__frame {
        transition: none;
    }
    .nimage:hover .nimage__img {
        transform: none;
    }
    .nimage__placeholder-dot {
        animation: none;
    }
}
</style>