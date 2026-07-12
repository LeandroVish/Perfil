<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterView } from 'vue-router'
import IntroOverlay from '@/components/intro/IntroOverlay.vue'
import { useThemeStore } from '@/stores/theme'

// Instancia cedo para aplicar a preferência de tema salva no carregamento.
useThemeStore()

const showIntro = ref(true)
const revealed = ref(false)

function onReveal() {
  revealed.value = true
}

function onFinish() {
  showIntro.value = false
  document.body.classList.remove('intro-lock')
}

onMounted(() => {
  document.body.classList.add('intro-lock')
})

onBeforeUnmount(() => {
  document.body.classList.remove('intro-lock')
})
</script>

<template>
  <div class="stage" :class="{ 'stage--in': revealed || !showIntro }">
    <RouterView />
  </div>
  <IntroOverlay v-if="showIntro" @reveal="onReveal" @finish="onFinish" />
</template>

<style scoped>
/* Entrada em cascata do conteúdo: deblur + rise + fade (só transform/opacity/filter) */
.stage {
  opacity: 0;
  transform: translateY(14px);
  filter: blur(12px);
  transition:
    opacity 0.9s ease,
    transform 1s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.9s ease;
}

.stage--in {
  opacity: 1;
  transform: none;
  filter: none;
}

@media (prefers-reduced-motion: reduce) {
  .stage {
    transition: opacity 0.3s ease;
    transform: none;
    filter: none;
  }
}
</style>
