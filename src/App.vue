<template>
    <div id="app">
        <StarfieldBackground />

        <div class="container">
            <Header />

            <main class="main-content">
                <QuestionInput
                    ref="inputComponent"
                    @question-submitted="handleQuestionSubmitted"
                />

                <CardDeck
                    v-if="cards.length > 0"
                    :cards="cards"
                    :flippedCards="flippedCards"
                />

                <ResultPanel
                    v-if="reading"
                    :reading="reading"
                    :cards="cards"
                    @new-divination="resetDivination"
                />

                <div v-if="error" class="error-message glass-effect">
                    <p>⚠ {{ error }}</p>
                    <button @click="resetDivination" class="retry-btn">
                        返回重试
                    </button>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';
import StarfieldBackground from './components/StarfieldBackground.vue';
import Header from './components/Header.vue';
import QuestionInput from './components/QuestionInput.vue';
import CardDeck from './components/CardDeck.vue';
import ResultPanel from './components/ResultPanel.vue';
import { drawCards } from './services/divination-service.js';
import { generateDivinationReading } from './services/ai-service.js';

const inputComponent = ref(null);
const cards = ref([]);
const flippedCards = ref([]);
const reading = ref('');
const error = ref('');
let currentQuestion = '';

const handleQuestionSubmitted = async (question) => {
    currentQuestion = question;
    error.value = '';
    reading.value = '';

    try {
        // Draw 3 cards
        cards.value = drawCards(3);
        flippedCards.value = [false, false, false];

        // Trigger flip animations with delays
        await nextTick();
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                flippedCards.value[i] = true;
            }, i * 600);
        }

        // Generate reading after all cards are flipped
        setTimeout(async () => {
            try {
                inputComponent.value?.setLoading(true);
                const divinationReading = await generateDivinationReading(
                    question,
                    cards.value
                );
                reading.value = divinationReading;
                inputComponent.value?.setLoading(false);
            } catch (err) {
                error.value = err.message || '生成占卜解读时出错，请稍后重试';
                inputComponent.value?.setLoading(false);
            }
        }, 2000);
    } catch (err) {
        error.value = err.message || '占卜过程中发生错误';
        inputComponent.value?.setLoading(false);
    }
};

const resetDivination = () => {
    cards.value = [];
    flippedCards.value = [];
    reading.value = '';
    error.value = '';
    currentQuestion = '';
    inputComponent.value?.resetQuestion();
    inputComponent.value?.setLoading(false);
};
</script>

<style scoped>
#app {
    min-height: 100vh;
    width: 100%;
    position: relative;
}

.container {
    position: relative;
    z-index: 1;
    padding: var(--spacing-lg) var(--spacing-md);
    max-width: 1000px;
    margin: 0 auto;
}

.main-content {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xl);
    animation: fadeIn 0.8s ease-in-out;
}

.error-message {
    max-width: 600px;
    margin: 0 auto;
    text-align: center;
    color: #ff9800;
    border-color: #ff9800;
}

.error-message p {
    font-size: 1.1rem;
    margin-bottom: var(--spacing-lg);
}

.retry-btn {
    width: 100%;
}

/* Responsive */
@media (max-width: 768px) {
    .container {
        padding: var(--spacing-md) var(--spacing-sm);
    }

    .main-content {
        gap: var(--spacing-lg);
    }
}
</style>
