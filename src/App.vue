<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { RouterView } from 'vue-router'
import IntroOverlay from '@/components/intro/IntroOverlay.vue'

const showIntro = ref(true)

watch(
  showIntro,
  (value) => {
    document.body.classList.toggle('intro-lock', value)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.body.classList.remove('intro-lock')
})
</script>

<template>
  <RouterView />
  <IntroOverlay v-if="showIntro" @finish="showIntro = false" />
</template>
