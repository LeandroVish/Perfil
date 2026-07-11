<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="mb-8">
    <h2 class="text-3xl font-bold tracking-tight text-foreground">
      {{ title }}
    </h2>
    <p v-if="subtitle" class="mt-2 max-w-2xl text-muted">
      {{ subtitle }}
    </p>
    <div class="mt-3 h-1 w-12 rounded-full bg-primary" />
  </div>
</template>
