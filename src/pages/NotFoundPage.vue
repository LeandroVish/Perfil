<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
</script>

<template>
  <section class="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
    <h1
      v-motion
      :initial="{ opacity: 0, scale: 0.9 }"
      :enter="{ opacity: 1, scale: 1 }"
      class="text-8xl font-bold text-primary/20"
    >
      404
    </h1>
    <p class="mt-4 text-xl font-medium text-foreground">
      {{ t('notFound.title') }}
    </p>
    <BaseButton to="/" class="mt-8">
      {{ t('notFound.back') }}
    </BaseButton>
  </section>
</template>
