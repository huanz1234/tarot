<template>
    <div class="input-section glass-effect">
        <h2>🔮 提出你的问题</h2>
        <p>聚焦你的疑惑，塔罗之力将为你指引迷茫</p>

        <form @submit.prevent="handleSubmit" class="input-form">
            <textarea
                v-model="question"
                :disabled="isLoading"
                placeholder="请输入你的问题...（例如：我最近的事业运如何？）"
                class="question-input"
            ></textarea>

            <button
                type="submit"
                :disabled="!question.trim() || isLoading"
                class="submit-btn"
            >
                <span v-if="!isLoading">✦ 开始占卜 ✦</span>
                <span v-else class="loading-text">
                    <span class="spinner"></span> 占卜中...
                </span>
            </button>
        </form>
    </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue';

const question = ref('');
const isLoading = ref(false);

const emit = defineEmits(['question-submitted']);

const handleSubmit = () => {
    if (question.value.trim()) {
        isLoading.value = true;
        emit('question-submitted', question.value);
        // Reset loading state after submission (parent component controls it)
    }
};

defineExpose({
    setLoading: (value) => {
        isLoading.value = value;
    },
    resetQuestion: () => {
        question.value = '';
    },
});
</script>

<style scoped>
.input-section {
    max-width: 600px;
    margin: 0 auto var(--spacing-xl);
    text-align: center;
}

.input-section h2 {
    margin-bottom: var(--spacing-md);
}

.input-section p {
    font-size: 0.95rem;
    margin-bottom: var(--spacing-lg);
    opacity: 0.9;
}

.input-form {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
}

.question-input {
    min-height: 120px;
    font-size: 1rem;
    padding: var(--spacing-md);
}

.submit-btn {
    padding: var(--spacing-md) var(--spacing-xl);
    font-size: 1.2rem;
    font-weight: bold;
    min-height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
}

.loading-text {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
}

.spinner {
    width: 20px;
    height: 20px;
    border: 2px solid rgba(212, 175, 55, 0.2);
    border-top-color: var(--gold-light);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

/* Responsive */
@media (max-width: 480px) {
    .input-section {
        margin-left: var(--spacing-md);
        margin-right: var(--spacing-md);
    }

    .submit-btn {
        font-size: 1rem;
        padding: var(--spacing-sm) var(--spacing-md);
    }
}
</style>
