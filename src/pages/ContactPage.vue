<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Mail } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useProfileStore } from '@/stores/profile'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'

const { t } = useI18n()
const { profile } = useProfileStore()

usePageMeta(t('contact.title'))
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <SectionTitle :title="t('contact.title')" :subtitle="t('contact.subtitle')" />

    <div class="grid gap-8 lg:grid-cols-2">
      <BaseCard
        v-motion
        :initial="{ opacity: 0, x: -16 }"
        :enter="{ opacity: 1, x: 0 }"
      >
        <h3 class="text-lg font-semibold text-foreground">E-mail</h3>
        <p class="mt-2 text-muted">{{ profile.email }}</p>
        <BaseButton
          :href="`mailto:${profile.email}`"
          class="mt-4"
        >
          <Mail :size="16" />
          {{ t('contact.sendEmail') }}
        </BaseButton>
      </BaseCard>

      <BaseCard
        v-motion
        :initial="{ opacity: 0, x: 16 }"
        :enter="{ opacity: 1, x: 0 }"
      >
        <h3 class="text-lg font-semibold text-foreground">Redes sociais</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="social in profile.socials" :key="social.id">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-muted transition-colors hover:text-primary"
            >
              {{ social.label }} →
            </a>
          </li>
        </ul>
      </BaseCard>
    </div>
  </section>
</template>
