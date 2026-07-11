<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Sparkles } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { thoughtsByRealm } from '@/data/thoughts'
import ThoughtBlock from '@/components/thoughts/ThoughtBlock.vue'
import RealmBackground from '@/components/thoughts/RealmBackground.vue'

usePageMeta('The End')

const items = computed(() => thoughtsByRealm('the-end'))

const endBlocks = [
  '/gallery/Minecraft%20Endstone%20Block%20Texture%20Pixel%20Art.jpeg',
  '/gallery/blocks/end-stone-bricks.png',
  '/gallery/blocks/purpur.png',
  '/gallery/blocks/obsidian.png',
]
</script>

<template>
  <section class="relative mx-auto max-w-5xl px-4 py-12 sm:px-6">
    <RealmBackground variant="end" :blocks="endBlocks" />

    <RouterLink
      to="/pensamentos"
      class="mb-8 inline-flex items-center gap-2 text-lg text-muted transition-colors hover:text-foreground font-pixel-body"
    >
      <ArrowLeft :size="18" />
      Voltar ao Overworld
    </RouterLink>

    <header class="text-center">
      <span
        class="animate-float-y mx-auto flex h-20 w-20 items-center justify-center rounded-md bg-gradient-to-br from-purple-500 to-indigo-800 text-[oklch(0.95_0.12_100)] shadow-[0_0_30px_rgba(168,85,247,0.6)]"
      >
        <Sparkles :size="40" />
      </span>
      <h1
        class="mt-6 font-pixel text-2xl leading-relaxed text-accent drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)] sm:text-4xl"
        v-motion
        :initial="{ opacity: 0, scale: 0.9 }"
        :enter="{ opacity: 1, scale: 1 }"
      >
        The End
      </h1>
      <p class="mx-auto mt-6 max-w-2xl text-xl text-muted font-pixel-body">
        No silêncio do vazio, as ideias sobre propósito, fins e novos começos ganham espaço.
      </p>
    </header>

    <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <ThoughtBlock
        v-for="(thought, index) in items"
        :key="thought.id"
        :thought="thought"
        :index="index"
      />
    </div>
  </section>
</template>
