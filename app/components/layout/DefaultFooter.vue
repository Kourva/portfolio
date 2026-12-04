<template>
    <footer class="portfolio-footer">
        <div class="container">
            <div class="footer-inner">
                <div class="footer-left">
                    <NTitle tag="span" variant="dot">{{ $t('header.title') }}</NTitle>
                    <NTitle tag="p" variant="mono" color="secondary" class="footer-regard">
                        {{ $t('footer.tagline') }}
                    </NTitle>
                </div>

                <div class="footer-right">
                    <NTitle tag="span" variant="mono" color="accent" class="footer-note">
                        {{ $t('footer.note') }}
                    </NTitle>
                    <NTitle tag="span" variant="mono" color="accent" class="footer-year">
                        {{ $t('footer.copyright', { year }) }}
                    </NTitle>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import NTitle from '../nothing/NTitle.vue';
const year = new Date().getFullYear()
</script>

<style scoped>
.portfolio-footer {
    margin-top: var(--space-16);
    padding-block: var(--space-8);
    border-top: 1px solid var(--color-border);
    background: var(--color-bg);
}

.footer-inner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-8);
}

.footer-left { display: flex; flex-direction: column; gap: 6px; }
.footer-regard { font-size: var(--fs-sm, 0.875rem); max-width: 40ch; }

.footer-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    text-align: right;
}
.footer-note { font-size: 0.8rem; letter-spacing: 0.15em; }
.footer-year { font-size: 0.65rem; letter-spacing: 0.25em; opacity: 0.8; }

/* ── Mobile: meta collapses to a single row ── */
@media (max-width: 640px) {
    .footer-inner {
        flex-direction: column;
        align-items: stretch;
        gap: var(--space-6);
    }

    .footer-left { gap: 8px; }
    .footer-regard { max-width: none; font-size: 0.82rem; }

    .footer-right {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        text-align: left;
        gap: var(--space-4);
        padding-top: var(--space-4);
        border-top: 1px solid var(--color-border);
        flex-wrap: wrap;
    }

    .footer-note { font-size: 0.68rem; letter-spacing: 0.1em; }
    .footer-year { font-size: 0.6rem; letter-spacing: 0.15em; opacity: 0.7; }
}

@media (max-width: 400px) {
    .footer-regard { font-size: 0.78rem; }
    .footer-note { font-size: 0.62rem; }
    .footer-year { font-size: 0.56rem; }
}
</style>