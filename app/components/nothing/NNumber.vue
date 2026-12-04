<template>
    <span class="number-svg" :aria-label="String(value)" role="img">
        <img
            v-for="(digit, i) in digits"
            :key="i"
            :src="urls[digit]"
            alt=""
            :width="size"
            :height="size"
            class="number-svg__digit"
            draggable="false"
        />
    </span>
</template>

<script setup lang="ts">
import url0 from '~/assets/svg/nothing-numbers/0.svg?url';
import url1 from '~/assets/svg/nothing-numbers/1.svg?url';
import url2 from '~/assets/svg/nothing-numbers/2.svg?url';
import url3 from '~/assets/svg/nothing-numbers/3.svg?url';
import url4 from '~/assets/svg/nothing-numbers/4.svg?url';
import url5 from '~/assets/svg/nothing-numbers/5.svg?url';
import url6 from '~/assets/svg/nothing-numbers/6.svg?url';
import url7 from '~/assets/svg/nothing-numbers/7.svg?url';
import url8 from '~/assets/svg/nothing-numbers/8.svg?url';
import url9 from '~/assets/svg/nothing-numbers/9.svg?url';

const props = withDefaults(
    defineProps<{
        value: number | string;
        size?: number;
    }>(),
    { size: 48 },
);

const urls: Record<string, string> = {
    '0': url0, '1': url1, '2': url2, '3': url3, '4': url4,
    '5': url5, '6': url6, '7': url7, '8': url8, '9': url9,
};

const digits = computed<string[]>(() =>
    String(props.value).split('').filter((c) => /\d/.test(c)),
);
</script>

<style scoped>
.number-svg {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    line-height: 0;
    direction: ltr;
}
.number-svg__digit {
    width: v-bind('`${size}px`');
    height: v-bind('`${size}px`');
    user-select: none;
    -webkit-user-drag: none;
}
</style>