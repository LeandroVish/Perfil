<script setup lang="ts">
import type { Component } from 'vue'
import { BookOpen, Film, Gamepad2, Music, Sparkles, Tv, Utensils } from '@lucide/vue'
import type { InterestCategory } from '@/types/profile'
import BaseCard from '@/components/ui/BaseCard.vue'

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

function iconFor(name: string): Component {
  return iconMap[name] ?? Sparkles
}
</script>

<template>
  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <BaseCard
      v-for="(category, index) in categories"
      :key="category.id"
      hover
      v-motion
      :initial="{ opacity: 0, y: 20 }"
      :visible-once="{ opacity: 1, y: 0, transition: { delay: index * 80 } }"
    >
      <div class="flex items-center gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <component :is="iconFor(category.icon)" :size="20" />
        </span>
        <h3 class="text-lg font-semibold text-foreground">
          {{ category.label }}
        </h3>
      </div>

      <ul class="mt-4 space-y-2">
        <li
          v-for="item in category.items"
          :key="item.name"
          class="flex items-baseline gap-2 text-sm"
        >
          <span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span class="font-medium text-foreground">{{ item.name }}</span>
          <span v-if="item.note" class="text-muted">— {{ item.note }}</span>
        </li>
      </ul>
    </BaseCard>
  </div>
</template>
