<script setup lang="ts">
import type { Component } from 'vue'
import { BookOpen, Film, Gamepad2, Music, Sparkles, Tv, Utensils } from '@lucide/vue'
import type { InterestCategory } from '@/types/profile'

defineProps<{
  categories: InterestCategory[]
}>()

const iconMap: Record<string, Component> = {
  music: Music,
  film: Film,
  tv: Tv,
  'gamepad-2': Gamepad2,
  'book-open': BookOpen,
  utensils: Utensils,
}

const gradients = [
  'from-orange-500 to-red-500',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-red-600',
  'from-red-500 to-orange-500',
  'from-yellow-500 to-amber-600',
  'from-orange-400 to-rose-500',
]

function iconFor(name: string): Component {
  return iconMap[name] ?? Sparkles
}
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <article
      v-for="(category, index) in categories"
      :key="category.id"
      class="shimmer group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 [transition-timing-function:var(--ease-out-soft)] hover:-translate-y-1 hover:scale-[1.02] hover:border-primary/30 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
      v-motion
      :initial="{ opacity: 0, y: 20 }"
      :visible-once="{ opacity: 1, y: 0, transition: { delay: index * 80 } }"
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
      </div>

      <div class="relative mt-4 flex flex-wrap gap-2">
        <span
          v-for="item in category.items"
          :key="item.name"
          class="group/chip inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1 text-sm text-foreground transition-colors hover:border-primary/40"
          :title="item.note"
        >
          {{ item.name }}
          <span v-if="item.note" class="text-xs text-muted">· {{ item.note }}</span>
        </span>
      </div>
    </article>
  </div>
</template>
