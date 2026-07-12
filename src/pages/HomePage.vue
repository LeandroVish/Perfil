<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { MapPin, Mail } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useTypewriter } from '@/composables/useTypewriter'
import { useProfileStore } from '@/stores/profile'
import { getInterests } from '@/data/interests'
import BaseButton from '@/components/ui/BaseButton.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import PhotoCarousel from '@/components/home/PhotoCarousel.vue'
import InterestsSection from '@/components/home/InterestsSection.vue'
import InterestDetails from '@/components/home/InterestDetails.vue'

const { t, locale } = useI18n()
const { profile } = useProfileStore()

const interests = computed(() => getInterests(locale.value))

const { output: typed } = useTypewriter(
  () => [profile.title, t('home.roleAlt1'), t('home.roleAlt2')],
  { typeSpeed: 85, deleteSpeed: 40, pause: 1600 },
)

usePageMeta()
</script>

<template>
  <div class="relative overflow-hidden">
    <div class="mx-auto max-w-5xl px-4 sm:px-6">
      <!-- Hero com efeito máquina de escrever -->
      <section v-reveal class="py-20 text-center sm:py-28">
        <div>
          <p data-reveal-item class="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            {{ t('home.greeting') }}
          </p>
          <h1
            data-reveal-item
            class="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl"
          >
            {{ profile.name }}
          </h1>
          <p data-reveal-item class="mt-4 flex min-h-[2.5rem] items-center justify-center text-xl text-muted sm:text-2xl">
            <span>{{ typed }}</span>
            <span class="animate-caret ml-1 inline-block h-6 w-[3px] bg-primary sm:h-7" />
          </p>

          <div data-reveal-item class="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
            <span class="inline-flex items-center gap-1.5">
              <MapPin :size="16" />
              {{ profile.location }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Mail :size="16" />
              {{ profile.email }}
            </span>
          </div>

          <div data-reveal-item class="mt-8 flex flex-wrap justify-center gap-3">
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
      <section v-reveal class="pb-16">
        <SectionTitle :title="t('home.aboutTitle')" />
        <p class="max-w-3xl text-lg leading-relaxed text-muted">
          {{ profile.bio }}
        </p>
      </section>

      <!-- Carrossel de fotos -->
      <section v-reveal class="pb-16">
        <SectionTitle :title="t('home.galleryTitle')" :subtitle="t('home.gallerySubtitle')" />
        <PhotoCarousel :photos="profile.gallery" />
      </section>

      <!-- Meus gostos -->
      <section v-reveal class="pb-16">
        <SectionTitle :title="t('home.interestsTitle')" :subtitle="t('home.interestsSubtitle')" />
        <InterestsSection :categories="interests" />
      </section>

      <!-- Detalhes de cada gosto (âncoras) -->
      <section class="pb-24">
        <InterestDetails :categories="interests" />
      </section>
    </div>
  </div>
</template>
