<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  variant: 'overworld' | 'nether' | 'end'
  image?: string
  blocks?: string[]
}>()

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

// Mosaico de blocos variados (imersão)
const mosaic = computed(() => {
  if (!props.blocks || props.blocks.length === 0) return []
  return Array.from({ length: 260 }, (_, i) => ({
    id: i,
    src: props.blocks![Math.floor(Math.random() * props.blocks!.length)],
  }))
})

const embers = computed(() =>
  Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${rand(0, 100)}%`,
    size: `${rand(3, 7)}px`,
    duration: `${rand(4, 9)}s`,
    delay: `${rand(0, 6)}s`,
  })),
)

const stars = computed(() =>
  Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${rand(0, 100)}%`,
    top: `${rand(0, 100)}%`,
    size: `${rand(1, 3)}px`,
    duration: `${rand(2, 5)}s`,
    delay: `${rand(0, 4)}s`,
  })),
)

const drifters = computed(() =>
  Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: `${rand(0, 100)}%`,
    top: `${rand(20, 100)}%`,
    size: `${rand(2, 5)}px`,
    duration: `${rand(6, 12)}s`,
    delay: `${rand(0, 6)}s`,
  })),
)
</script>

<template>
  <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <!-- Mosaico de blocos -->
    <div v-if="mosaic.length" class="mc-mosaic absolute inset-0">
      <span
        v-for="cell in mosaic"
        :key="cell.id"
        class="mc-mosaic__cell"
        :style="{ backgroundImage: `url('${cell.src}')` }"
      />
    </div>

    <!-- Textura tileada única (fallback) -->
    <div
      v-else-if="image"
      class="tex-tiled absolute inset-0"
      :style="{ backgroundImage: `url('${image}')` }"
    />

    <!-- Overworld -->
    <template v-if="variant === 'overworld'">
      <div v-if="!image && !mosaic.length" class="absolute inset-0 bg-gradient-to-b from-sky-500/25 via-transparent to-primary/10" />
      <div v-if="!image && !mosaic.length" class="tex-dirt absolute inset-x-0 bottom-0 h-24 opacity-40" />
    </template>

    <!-- Nether: escurecimento + brasas + brilho de lava -->
    <template v-else-if="variant === 'nether'">
      <div v-if="!image && !mosaic.length" class="tex-netherrack absolute inset-0 opacity-50" />
      <div class="absolute inset-0 bg-gradient-to-b from-[oklch(0.14_0.06_25)]/75 via-[oklch(0.16_0.06_25)]/55 to-[oklch(0.14_0.06_25)]/80" />
      <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-orange-600/40 via-red-700/20 to-transparent" />
      <span
        v-for="e in embers"
        :key="e.id"
        class="animate-ember absolute bottom-0 rounded-full bg-orange-400"
        :style="{
          left: e.left,
          width: e.size,
          height: e.size,
          animationDuration: e.duration,
          animationDelay: e.delay,
          boxShadow: '0 0 6px 1px rgba(251,146,60,0.8)',
        }"
      />
    </template>

    <!-- The End: void + estrelas + partículas -->
    <template v-else>
      <div v-if="!image && !mosaic.length" class="tex-void absolute inset-0 opacity-70" />
      <div class="absolute inset-0 bg-gradient-to-b from-[oklch(0.11_0.05_300)]/85 via-[oklch(0.13_0.05_300)]/78 to-[oklch(0.11_0.05_300)]/88" />
      <span
        v-for="s in stars"
        :key="`s-${s.id}`"
        class="animate-twinkle absolute rounded-full bg-white"
        :style="{
          left: s.left,
          top: s.top,
          width: s.size,
          height: s.size,
          animationDuration: s.duration,
          animationDelay: s.delay,
        }"
      />
      <span
        v-for="d in drifters"
        :key="`d-${d.id}`"
        class="animate-end-drift absolute rounded-full bg-purple-300"
        :style="{
          left: d.left,
          top: d.top,
          width: d.size,
          height: d.size,
          animationDuration: d.duration,
          animationDelay: d.delay,
          boxShadow: '0 0 8px 2px rgba(216,180,254,0.7)',
        }"
      />
    </template>
  </div>
</template>

<style scoped>
.mc-mosaic {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  grid-auto-rows: 72px;
}

.mc-mosaic__cell {
  background-size: cover;
  background-position: center;
  image-rendering: pixelated;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.35);
}
</style>
