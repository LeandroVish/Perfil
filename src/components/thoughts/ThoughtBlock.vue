<script setup lang="ts">
import type { Thought } from '@/data/thoughts'

defineProps<{
  thought: Thought
  index?: number
}>()
</script>

<template>
  <article
    class="mc-block bg-surface p-5 transition-transform duration-200 hover:-translate-y-1"
    v-motion
    :initial="{ opacity: 0, y: 20 }"
    :visible-once="{ opacity: 1, y: 0, transition: { delay: (index ?? 0) * 90 } }"
  >
    <span
      class="mc-block inline-block bg-primary px-2 py-1 text-[0.6rem] uppercase tracking-wider text-primary-foreground font-pixel"
    >
      {{ thought.tag }}
    </span>
    <h3 class="mt-3 text-lg font-bold text-foreground font-pixel-body sm:text-xl">
      {{ thought.title }}
    </h3>
    <p class="mt-2 text-lg leading-snug text-muted font-pixel-body">
      {{ thought.body }}
    </p>
  </article>
</template>
