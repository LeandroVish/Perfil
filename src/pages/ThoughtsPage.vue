<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Flame, Sparkles } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { thoughtsByRealm } from '@/data/thoughts'
import ThoughtBlock from '@/components/thoughts/ThoughtBlock.vue'

usePageMeta('Pensamentos')

const overworld = computed(() => thoughtsByRealm('overworld'))
</script>

<template>
  <section class="mx-auto max-w-5xl px-4 py-12 sm:px-6">
    <header class="text-center">
      <h1
        class="font-pixel text-2xl leading-relaxed text-primary sm:text-4xl"
        v-motion
        :initial="{ opacity: 0, y: -16 }"
        :enter="{ opacity: 1, y: 0 }"
      >
        Pensamentos
      </h1>
      <p class="mx-auto mt-6 max-w-2xl text-xl text-muted font-pixel-body">
        Bem-vindo ao meu Overworld de ideias, reflexões e comentários aleatórios.
        Explore por aqui — ou atravesse um portal para outras dimensões.
      </p>
    </header>

    <!-- Portais -->
    <div class="mt-10 grid gap-5 sm:grid-cols-2">
      <RouterLink
        to="/pensamentos/nether"
        class="mc-block group relative flex items-center gap-4 overflow-hidden bg-[oklch(0.3_0.12_25)] p-6 transition-transform hover:-translate-y-1"
      >
        <span class="animate-portal flex h-14 w-14 items-center justify-center rounded-md bg-[oklch(0.5_0.2_25)] text-white">
          <Flame :size="28" />
        </span>
        <span>
          <span class="block font-pixel text-sm text-[oklch(0.95_0.05_45)] sm:text-base">Nether</span>
          <span class="mt-2 block text-lg text-[oklch(0.9_0.06_45)] font-pixel-body">
            Pensamentos sob pressão e no caos
          </span>
        </span>
      </RouterLink>

      <RouterLink
        to="/pensamentos/the-end"
        class="mc-block group relative flex items-center gap-4 overflow-hidden bg-[oklch(0.22_0.06_300)] p-6 transition-transform hover:-translate-y-1"
      >
        <span class="animate-portal flex h-14 w-14 items-center justify-center rounded-md bg-[oklch(0.4_0.12_300)] text-[oklch(0.95_0.12_100)]">
          <Sparkles :size="28" />
        </span>
        <span>
          <span class="block font-pixel text-sm text-[oklch(0.95_0.05_100)] sm:text-base">The End</span>
          <span class="mt-2 block text-lg text-[oklch(0.9_0.04_300)] font-pixel-body">
            Ideias do vazio e sobre o futuro
          </span>
        </span>
      </RouterLink>
    </div>

    <!-- Pensamentos do Overworld -->
    <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <ThoughtBlock
        v-for="(thought, index) in overworld"
        :key="thought.id"
        :thought="thought"
        :index="index"
      />
    </div>
  </section>
</template>
