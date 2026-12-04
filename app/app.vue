<template>
    <div class="app-shell">
        <svg
            class="ncard__defs"
            width="0"
            height="0"
            aria-hidden="true"
            focusable="false"
        >
            <filter
                id="liquid-glass"
                x="-25%"
                y="-25%"
                width="150%"
                height="150%"
                color-interpolation-filters="sRGB"
            >
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.01"
                    numOctaves="1"
                    seed="5"
                    result="noise"
                />
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="60"
                    xChannelSelector="R"
                    yChannelSelector="G"
                />
            </filter>
        </svg>

        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </div>
</template>

<style scoped>
.app-shell {
    position: relative;
    min-height: 100dvh;
    isolation: isolate;
}

.app-shell::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: radial-gradient(
        circle at 1px 1px,
        color-mix(in srgb, currentColor 12%, transparent) 1px,
        transparent 0
    );
    background-size: 16px 16px;
    mask-image: radial-gradient(ellipse at center, black 60%, transparent 100%);
}

@media (prefers-reduced-motion: reduce) {
    .app-shell::before { 
        mask-image: none; 
    }
}
</style>
