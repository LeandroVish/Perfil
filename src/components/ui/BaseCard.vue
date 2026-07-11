<script setup lang="ts">
defineProps<{
  hover?: boolean
}>()
</script>

<template>
  <div
    class="rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300"
    :class="hover && 'hover:-translate-y-1 hover:shadow-md hover:border-primary/30'"
  >
    <slot />
  </div>
</template>
