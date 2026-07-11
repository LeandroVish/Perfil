<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { MapPin, Mail } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useTypewriter } from '@/composables/useTypewriter'
import { useProfileStore } from '@/stores/profile'
import BaseButton from '@/components/ui/BaseButton.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import PhotoCarousel from '@/components/home/PhotoCarousel.vue'
import InterestsSection from '@/components/home/InterestsSection.vue'

const { t } = useI18n()
const { profile } = useProfileStore()

const { output: typed } = useTypewriter(
  [profile.title, 'Entusiasta de tecnologia', 'Sempre aprendendo'],
  { typeSpeed: 85, deleteSpeed: 40, pause: 1600 },
)

usePageMeta()
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- Fundo animado -->
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="animate-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
      <div class="animate-blob absolute right-0 top-40 h-80 w-80 rounded-full bg-accent/20 blur-3xl" style="animation-delay: -6s" />
      <div class="animate-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary/15 blur-3xl" style="animation-delay: -12s" />
    </div>

    <div class="mx-auto max-w-5xl px-4 sm:px-6">
      <!-- Hero com efeito máquina de escrever -->
      <section class="py-20 text-center sm:py-28">
        <div
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        >
          <p class="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            {{ t('home.greeting') }}
          </p>
          <h1
            class="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl"
          >
            {{ profile.name }}
          </h1>
          <p class="mt-4 flex min-h-[2.5rem] items-center justify-center text-xl text-muted sm:text-2xl">
            <span>{{ typed }}</span>
            <span class="animate-caret ml-1 inline-block h-6 w-[3px] bg-primary sm:h-7" />
          </p>

          <div class="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
            <span class="inline-flex items-center gap-1.5">
              <MapPin :size="16" />
              {{ profile.location }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Mail :size="16" />
              {{ profile.email }}
            </span>
          </div>

          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <BaseButton to="/pensamentos" size="lg">
              {{ t('home.cta') }}
            </BaseButton>
            <BaseButton to="/contato" variant="secondary" size="lg">
              {{ t('home.contact') }}
            </BaseButton>
          </div>
        </div>
      </section>

      <!-- Texto breve sobre mim -->
      <section
        class="pb-16"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
      >
        <SectionTitle :title="t('home.aboutTitle')" />
        <p class="max-w-3xl text-lg leading-relaxed text-muted">
          {{ profile.bio }}
        </p>
      </section>

      <!-- Carrossel de fotos -->
      <section
        class="pb-16"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
      >
        <SectionTitle :title="t('home.galleryTitle')" :subtitle="t('home.gallerySubtitle')" />
        <PhotoCarousel :photos="profile.gallery" />
      </section>

      <!-- Meus gostos -->
      <section
        class="pb-20"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visible-once="{ opacity: 1, y: 0 }"
      >
        <SectionTitle :title="t('home.interestsTitle')" :subtitle="t('home.interestsSubtitle')" />
        <InterestsSection :categories="profile.interests" />
      </section>
    </div>
  </div>
</template>
