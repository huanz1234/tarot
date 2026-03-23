<template>
    <div class="deck-container">
        <div class="cards-wrapper">
            <TarotCard
                v-for="(card, index) in cards"
                :key="index"
                :card="card"
                :isFlipped="flippedCards[index]"
            />
        </div>
    </div>
</template>

<script setup>
import { defineProps } from 'vue';
import TarotCard from './TarotCard.vue';

defineProps({
    cards: {
        type: Array,
        default: () => [],
    },
    flippedCards: {
        type: Array,
        default: () => [],
    },
});
</script>

<style scoped>
.deck-container {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: var(--spacing-xl) 0;
}

.cards-wrapper {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
    perspective: 1200px;
}

/* Responsive */
@media (max-width: 768px) {
    .cards-wrapper {
        gap: 1.5rem;
    }
}

@media (max-width: 480px) {
    .cards-wrapper {
        gap: 1rem;
    }
}
</style>
