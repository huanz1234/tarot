<template>
    <div class="card-container" :class="{ flipped: isFlipped }">
        <div class="card-inner">
            <!-- Card Back -->
            <div class="card-back">
                <div class="card-back-pattern">✦</div>
            </div>

            <!-- Card Front -->
            <div class="card-front">
                <div class="card-content">
                    <div class="card-number">{{ card.number }}</div>
                    <div class="card-name">{{ card.nameZh }}</div>
                    <div class="card-name-en">{{ card.name }}</div>
                    <div class="card-suit">{{ card.suitZh }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
    card: {
        type: Object,
        required: true,
    },
    isFlipped: {
        type: Boolean,
        default: false,
    },
});
</script>

<style scoped>
.card-container {
    width: 140px;
    height: 220px;
    perspective: 1000px;
    cursor: pointer;
    transition: transform 0.2s ease;
}

.card-container:hover {
    transform: scale(1.05);
}

.card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.8s ease;
    transform-style: preserve-3d;
}

.card-container.flipped .card-inner {
    transform: rotateY(180deg);
}

.card-back,
.card-front {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 8px;
    border: 2px solid var(--gold);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    box-shadow:
        0 8px 16px rgba(0, 0, 0, 0.4),
        inset 0 0 10px rgba(212, 175, 55, 0.2);
}

.card-back {
    background: linear-gradient(
        135deg,
        var(--secondary-purple) 0%,
        var(--primary-purple) 100%
    );
    border: 3px solid var(--gold);
}

.card-back-pattern {
    color: var(--gold);
    font-size: 4rem;
    opacity: 0.6;
    animation: pulse 2s infinite;
    text-shadow: 0 0 10px rgba(212, 175, 55, 0.4);
}

.card-front {
    background: linear-gradient(
        135deg,
        rgba(74, 20, 140, 0.8) 0%,
        rgba(126, 27, 114, 0.8) 100%
    );
    transform: rotateY(180deg);
    padding: 12px;
}

.card-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-align: center;
    width: 100%;
}

.card-number {
    font-size: 1.8rem;
    color: var(--gold-light);
    font-weight: bold;
}

.card-name {
    font-size: 1rem;
    color: var(--gold-light);
    font-weight: bold;
    letter-spacing: 0.5px;
}

.card-name-en {
    font-size: 0.7rem;
    color: var(--text-light);
    opacity: 0.8;
    max-width: 100px;
    word-wrap: break-word;
    line-height: 1.2;
}

.card-suit {
    font-size: 0.75rem;
    color: var(--gold);
    margin-top: 4px;
}

/* Responsive */
@media (max-width: 480px) {
    .card-container {
        width: 110px;
        height: 170px;
    }

    .card-back-pattern {
        font-size: 3rem;
    }

    .card-number {
        font-size: 1.4rem;
    }

    .card-name {
        font-size: 0.85rem;
    }

    .card-name-en {
        font-size: 0.6rem;
    }
}
</style>
