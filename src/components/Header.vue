<template>
    <header class="app-header glass-effect">
        <div class="header-content">
            <h1>🔮 神秘塔罗占卜 🔮</h1>
            <p class="subtitle">聆听命运的低语，探寻内心的真实</p>
        </div>
    </header>
</template>

<script setup></script>

<style scoped>
.app-header {
    text-align: center;
    margin-bottom: var(--spacing-xl);
    border-bottom: 2px solid var(--border-color);
}

.header-content {
    padding: var(--spacing-lg) var(--spacing-md);
}

.app-header h1 {
    font-size: 2.5rem;
    margin-bottom: var(--spacing-md);
    animation: fadeIn 0.8s ease-in-out;
}

.subtitle {
    font-size: 1rem;
    color: var(--text-light);
    opacity: 0.9;
    letter-spacing: 1px;
    font-style: italic;
}

/* Responsive */
@media (max-width: 768px) {
    .app-header h1 {
        font-size: 2rem;
    }

    .subtitle {
        font-size: 0.9rem;
    }
}

@media (max-width: 480px) {
    .app-header {
        margin-bottom: var(--spacing-lg);
    }

    .app-header h1 {
        font-size: 1.5rem;
        margin-bottom: var(--spacing-sm);
    }

    .subtitle {
        font-size: 0.8rem;
    }
}
</style>
