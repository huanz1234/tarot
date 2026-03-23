<template>
    <div class="starfield" ref="starfieldRef"></div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const starfieldRef = ref(null);

onMounted(() => {
    const starfield = starfieldRef.value;
    if (!starfield) return;

    // Create 200 random stars
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        const size = Math.random() * 2 + 0.5;
        star.style.width = size + 'px';
        star.style.height = size + 'px';

        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;

        starfield.appendChild(star);
    }
});
</script>

<style scoped>
.starfield {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
}

.star {
    position: absolute;
    background: white;
    border-radius: 50%;
    filter: blur(0.3px);
    box-shadow: 0 0 2px 0px rgba(255, 255, 255, 0.8);
}
</style>
