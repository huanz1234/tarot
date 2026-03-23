<template>
    <div v-if="reading" class="result-panel glass-effect slide-up">
        <h2>✦ 占卜解读 ✦</h2>

        <div class="cards-display">
            <div
                v-for="(card, index) in cards"
                :key="index"
                class="result-card"
            >
                <div class="card-name">{{ card.nameZh }}</div>
                <div class="card-name-en">{{ card.name }}</div>
            </div>
        </div>

        <div class="reading-content">
            <p
                v-for="(line, index) in readingLines"
                :key="index"
                class="reading-line"
            >
                {{ line }}
            </p>
        </div>

        <button @click="handleNewDivination" class="new-btn">
            ✦ 再占一次 ✦
        </button>
    </div>
</template>

<script setup>
import { computed, defineProps, defineEmits } from 'vue';

const props = defineProps({
    reading: {
        type: String,
        default: '',
    },
    cards: {
        type: Array,
        default: () => [],
    },
});

const emit = defineEmits(['new-divination']);

const readingLines = computed(() => {
    return props.reading.split('\n').filter((line) => line.trim());
});

const handleNewDivination = () => {
    emit('new-divination');
};
</script>

<style scoped>
.result-panel {
    max-width: 700px;
    margin: 0 auto;
    animation: slideUp 0.6s ease-in-out;
}

.result-panel h2 {
    text-align: center;
    margin-bottom: var(--spacing-lg);
    font-size: 1.8rem;
}

.cards-display {
    display: flex;
    justify-content: center;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
    flex-wrap: wrap;
}

.result-card {
    background: rgba(212, 175, 55, 0.1);
    border: 2px solid var(--gold);
    border-radius: var(--radius-md);
    padding: var(--spacing-md);
    text-align: center;
    min-width: 100px;
}

.card-name {
    font-weight: bold;
    color: var(--gold-light);
    font-size: 0.95rem;
    margin-bottom: 4px;
}

.card-name-en {
    font-size: 0.75rem;
    color: var(--text-light);
    opacity: 0.8;
}

.reading-content {
    margin: var(--spacing-xl) 0;
    line-height: 1.8;
}

.reading-line {
    margin-bottom: var(--spacing-md);
    animation: lineAppear 0.5s ease-in-out forwards;
    opacity: 0;
}

.reading-line:nth-child(1) {
    animation-delay: 0.1s;
}
.reading-line:nth-child(2) {
    animation-delay: 0.2s;
}
.reading-line:nth-child(3) {
    animation-delay: 0.3s;
}
.reading-line:nth-child(4) {
    animation-delay: 0.4s;
}
.reading-line:nth-child(5) {
    animation-delay: 0.5s;
}
.reading-line:nth-child(n + 6) {
    animation-delay: 0.6s;
}

.new-btn {
    width: 100%;
    margin-top: var(--spacing-lg);
    font-size: 1.1rem;
}

/* Responsive */
@media (max-width: 480px) {
    .result-panel {
        margin-left: var(--spacing-md);
        margin-right: var(--spacing-md);
    }

    .cards-display {
        gap: var(--spacing-sm);
    }

    .result-card {
        min-width: 80px;
        padding: var(--spacing-sm);
    }

    .reading-line {
        font-size: 0.9rem;
        margin-bottom: var(--spacing-md);
    }
}
</style>
