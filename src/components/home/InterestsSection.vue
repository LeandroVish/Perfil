<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowDown, Film, Gamepad2, Music, Sparkles, Tv } from '@lucide/vue'
import type { Interest } from '@/data/interests'

defineProps<{
  categories: Interest[]
}>()

const iconMap: Record<string, Component> = {
  music: Music,
  film: Film,
  tv: Tv,
  'gamepad-2': Gamepad2,
  sparkles: Sparkles,
}

const gradients = [
  'from-orange-500 to-red-500',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-red-600',
  'from-red-500 to-orange-500',
  'from-yellow-500 to-amber-600',
]

function iconFor(name: string): Component {
  return iconMap[name] ?? Sparkles
}

function goTo(id: string) {
  const el = document.getElementById(`gosto-${id}`)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <button
      v-for="(category, index) in categories"
      :key="category.id"
      type="button"
      class="shimmer group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 text-left shadow-sm transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:var(--ease-out-soft)] hover:-translate-y-1 hover:scale-[1.02] hover:border-primary/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transform-none motion-reduce:transition-none"
      :aria-label="`Ver mais sobre ${category.label}`"
      v-motion
      :initial="{ opacity: 0, y: 20 }"
      :visible-once="{ opacity: 1, y: 0, transition: { delay: index * 80 } }"
      @click="goTo(category.id)"
    >
      <!-- brilho de fundo no hover -->
      <div
        class="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        :class="gradients[index % gradients.length]"
      />

      <div class="relative flex items-center gap-3">
        <span
          class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm"
          :class="gradients[index % gradients.length]"
        >
          <component :is="iconFor(category.icon)" :size="22" />
        </span>
        <h3 class="text-lg font-semibold text-foreground">
          {{ category.label }}
        </h3>
        <ArrowDown
          :size="16"
          class="ml-auto text-muted transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-primary"
        />
      </div>

      <p class="relative mt-3 text-sm leading-relaxed text-muted">
        {{ category.blurb }}
      </p>

      <div class="relative mt-4 flex flex-wrap gap-2">
        <span
          v-for="teaser in category.teasers"
          :key="teaser"
          class="inline-flex items-center rounded-full border border-border bg-surface-elevated px-3 py-1 text-sm text-foreground transition-colors group-hover:border-primary/40"
        >
          {{ teaser }}
        </span>
      </div>
    </button>
  </div>
</template>
