<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { useIntervalFn } from '@vueuse/core'
import type { GalleryPhoto } from '@/types/profile'

const props = withDefaults(
  defineProps<{
    photos: GalleryPhoto[]
    interval?: number
  }>(),
  { interval: 4500 },
)

const current = ref(0)
const isPaused = ref(false)

const count = computed(() => props.photos.length)

function go(index: number) {
  if (count.value === 0) return
  current.value = (index + count.value) % count.value
}

function next() {
  go(current.value + 1)
}

function prev() {
  go(current.value - 1)
}

useIntervalFn(() => {
  if (!isPaused.value) next()
}, props.interval)
</script>

<template>
  <div
    class="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-sm"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <div
      class="flex transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)]"
      :style="{ transform: `translateX(-${current * 100}%)` }"
    >
      <figure
        v-for="(photo, index) in photos"
        :key="photo.id"
        class="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-[16/9]"
      >
        <img
          :src="photo.src"
          :alt="photo.alt"
          class="h-full w-full object-cover transition-[transform,filter] duration-700 [transition-timing-function:var(--ease-out-soft)] will-change-transform motion-reduce:transition-none"
          :class="index === current ? 'scale-100 blur-0' : 'scale-105 blur-[6px]'"
          loading="lazy"
        />
        <figcaption
          v-if="photo.caption"
          class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-sm font-medium text-white"
        >
          {{ photo.caption }}
        </figcaption>
      </figure>
    </div>

    <button
      type="button"
      class="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground shadow backdrop-blur transition hover:bg-background"
      aria-label="Anterior"
      @click="prev"
    >
      <ChevronLeft :size="20" />
    </button>
    <button
      type="button"
      class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground shadow backdrop-blur transition hover:bg-background"
      aria-label="Próxima"
      @click="next"
    >
      <ChevronRight :size="20" />
    </button>

    <div class="absolute inset-x-0 bottom-3 flex justify-center gap-2">
      <button
        v-for="(photo, index) in photos"
        :key="photo.id"
        type="button"
        class="h-2 rounded-full transition-all"
        :class="index === current ? 'w-6 bg-primary' : 'w-2 bg-white/60 hover:bg-white'"
        :aria-label="`Ir para foto ${index + 1}`"
        @click="go(index)"
      />
    </div>
  </div>
</template>
