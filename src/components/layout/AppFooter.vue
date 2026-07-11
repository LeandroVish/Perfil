<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useProfileStore } from '@/stores/profile'

const { t } = useI18n()
const { profile } = useProfileStore()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border bg-surface">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
      <p class="text-sm text-muted">
        © {{ year }} {{ profile.name }}. {{ t('footer.builtWith') }}.
      </p>

      <div class="flex items-center gap-4">
        <a
          v-for="social in profile.socials"
          :key="social.id"
          :href="social.url"
          target="_blank"
          rel="noopener noreferrer"
          class="link-underline text-sm text-muted transition-colors hover:text-primary"
        >
          {{ social.label }}
        </a>
      </div>
    </div>
  </footer>
</template>
