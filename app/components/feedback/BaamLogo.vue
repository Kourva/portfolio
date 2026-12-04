<template>
    <svg 
        class="loading-logo"
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 86.15 87.84"
    >
        <path class="part part1" fill-rule="evenodd" d="M2.9 40C4 20 22 3 42 2.8S76 15 79.9 31.2C74 47 58 58 41.4 52.6S17 33.5 2.9 40ZM46.2 13.8a14.4 14.4 0 1 1 0 28.8 14.4 14.4 0 1 1 0-28.8Z"/>
        <path class="part part2" d="M3 41.7C18 42 26 62 24 79.2 10 70 2 56 3 41.7Z"/>
        <path class="part part3" d="M80.5 34.1C88 62 68 87 41 85.1 62 70 73 58 80.5 34.1Z"/>
    </svg>
</template>

<style scoped>
.loading-logo {
    width: 150px;
    height: 120px;
    animation: breathe 1s ease forwards infinite;
}

.part {
    fill: none;
    stroke: white;
    stroke-width: 1.3;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    animation: draw 1s ease forwards, fillin 0.6s ease forwards;
    animation-fill-mode: forwards;
    animation-timeline: view();   
    animation-range-end: 50%;
}

/* draw sequence delay */
.part1 { animation-delay: 0s, 0.7s; }
.part2 { animation-delay: 0.1s, 0.8s; }
.part3 { animation-delay: 0.2s, 1s; }

@keyframes draw {
    to { stroke-dashoffset: 0; }
}

@keyframes fillin {
    from { fill: transparent; }
    to { fill: #173C76; stroke: #173C76; }
}

@keyframes breathe {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.01); opacity: 0.8; }
}
</style>