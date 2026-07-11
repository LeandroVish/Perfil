<script setup lang="ts">
defineProps<{
  hover?: boolean
}>()
</script>

<template>
  <div
    class="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 will-change-transform motion-reduce:transform-none motion-reduce:transition-none"
    :class="hover && 'shimmer hover:-translate-y-1 hover:scale-[1.02] hover:border-primary/30 hover:shadow-lg'"
    style="transition-timing-function: var(--ease-out-soft)"
  >
    <slot />
  </div>
</template>
