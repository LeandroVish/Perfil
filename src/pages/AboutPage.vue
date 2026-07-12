<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  Calendar,
  CircleDot,
  GraduationCap,
  Languages,
  Layout,
  MapPin,
  Sparkles,
  User,
} from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { getAbout } from '@/data/about'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import AboutDivider from '@/components/about/AboutDivider.vue'

const { locale, t } = useI18n()
const about = computed(() => getAbout(locale.value))

usePageMeta(() => t('meta.about'))

const statIcons: Record<string, Component> = {
  user: User,
  calendar: Calendar,
  'map-pin': MapPin,
  'graduation-cap': GraduationCap,
  layout: Layout,
  sparkles: Sparkles,
  languages: Languages,
  'circle-dot': CircleDot,
}
</script>

<template>
  <div class="about-page">
  <div class="mx-auto max-w-5xl px-4 sm:px-6">
    <!-- Hero -->
    <header v-reveal class="about-hero pb-6 pt-16 text-center sm:pt-24 sm:pb-10">
      <p data-reveal-item class="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
        {{ about.hero.tagline }}
      </p>
      <h1
        data-reveal-item
        class="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl"
      >
        {{ about.hero.name }}
      </h1>
      <div data-reveal-item class="mt-5 flex flex-wrap items-center justify-center gap-3">
        <span class="about-pill">{{ about.hero.age }}</span>
        <span class="about-pill">{{ about.hero.course }}</span>
      </div>
    </header>

    <!-- Seção 1: Quem sou eu -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.intro.title" />
      <div class="space-y-5">
        <p
          v-for="(paragraph, i) in about.intro.paragraphs"
          :key="i"
          data-reveal-item
          class="max-w-3xl text-lg leading-relaxed text-muted"
        >
          {{ paragraph }}
        </p>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 2: Minha personalidade -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.personality.title" />
      <div class="space-y-5">
        <p
          v-for="(paragraph, i) in about.personality.paragraphs"
          :key="i"
          data-reveal-item
          class="max-w-3xl text-lg leading-relaxed text-muted"
        >
          {{ paragraph }}
        </p>
        <blockquote data-reveal-item class="about-quote">
          <p>{{ about.personality.quote }}</p>
        </blockquote>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 3: Além do código -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.outsideCode.title" :subtitle="about.outsideCode.subtitle" />
      <div class="grid gap-5 sm:grid-cols-2">
        <BaseCard
          v-for="hobby in about.outsideCode.hobbies"
          :key="hobby.title"
          data-reveal-item
          hover
          class="!p-5"
        >
          <div class="flex items-start gap-4">
            <span class="about-emoji" aria-hidden="true">{{ hobby.emoji }}</span>
            <div class="min-w-0 flex-1">
              <h3 class="text-lg font-semibold text-foreground">{{ hobby.title }}</h3>
              <p
                v-for="(line, i) in hobby.lines"
                :key="`l-${i}`"
                class="mt-1.5 text-sm leading-relaxed text-muted"
              >
                {{ line }}
              </p>
              <p v-if="hobby.highlight" class="mt-2 text-sm font-medium text-primary">
                {{ hobby.highlight }}
              </p>
              <ul v-if="hobby.bullets?.length" class="mt-2 space-y-1">
                <li
                  v-for="(bullet, i) in hobby.bullets"
                  :key="`b-${i}`"
                  class="text-sm text-muted before:mr-2 before:text-primary before:content-['·']"
                >
                  {{ bullet }}
                </li>
              </ul>
            </div>
          </div>
        </BaseCard>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 4: Linha do tempo -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.timeline.title" :subtitle="about.timeline.subtitle" />
      <ol class="about-timeline mx-auto max-w-xl">
        <li
          v-for="(step, i) in about.timeline.steps"
          :key="step"
          data-reveal-item
          class="about-timeline__item"
          :class="{ 'is-last': i === about.timeline.steps.length - 1 }"
        >
          <span class="about-timeline__dot" />
          <span class="about-timeline__text">{{ step }}</span>
        </li>
      </ol>
    </section>

    <AboutDivider />

    <!-- Seção 5: Estatísticas -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.stats.title" />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="stat in about.stats.items"
          :key="stat.key"
          data-reveal-item
          class="about-stat-card"
        >
          <span class="about-stat-card__icon">
            <component :is="statIcons[stat.icon] ?? User" :size="18" :stroke-width="2" />
          </span>
          <p class="text-xs font-medium uppercase tracking-wider text-muted">{{ stat.label }}</p>
          <p class="mt-1 text-sm font-medium leading-snug text-foreground">{{ stat.value }}</p>
        </article>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 6: Curiosidades -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.curiosities.title" />
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(item, i) in about.curiosities.items"
          :key="i"
          data-reveal-item
          class="about-curiosity"
        >
          <span class="text-xl" aria-hidden="true">{{ item.emoji }}</span>
          <p class="text-sm leading-relaxed text-muted">{{ item.text }}</p>
        </article>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 7: Valores -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.values.title" :subtitle="about.values.subtitle" />
      <div class="flex flex-wrap gap-3">
        <span
          v-for="value in about.values.items"
          :key="value"
          data-reveal-item
          class="about-value-chip"
        >
          {{ value }}
        </span>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 8: Tecnologias -->
    <section v-reveal class="pb-4">
      <SectionTitle :title="about.tech.title" :subtitle="about.tech.subtitle" />
      <div class="grid gap-5 sm:grid-cols-2">
        <BaseCard
          v-for="cat in about.tech.categories"
          :key="cat.name"
          data-reveal-item
          hover
          class="!p-5"
        >
          <h3 class="text-sm font-semibold uppercase tracking-wider text-primary">{{ cat.name }}</h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="tech in cat.items" :key="tech" class="about-tech-chip">
              {{ tech }}
            </span>
          </div>
        </BaseCard>
      </div>
    </section>

    <AboutDivider />

    <!-- Seção 9: Objetivos -->
    <section v-reveal class="pb-24 sm:pb-28">
      <SectionTitle :title="about.goals.title" />
      <div class="mx-auto max-w-3xl space-y-5">
        <p
          v-for="(paragraph, i) in about.goals.paragraphs"
          :key="i"
          data-reveal-item
          class="text-lg leading-relaxed text-muted"
        >
          {{ paragraph }}
        </p>
      </div>
    </section>
  </div>
  </div>
</template>

<style scoped>
.about-page {
  position: relative;
  overflow: hidden;
}

.about-pill {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border: 1px solid color-mix(in oklch, var(--color-primary) 25%, var(--color-border));
  background: color-mix(in oklch, var(--color-primary) 8%, var(--color-surface));
  padding: 0.35rem 0.9rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-foreground);
}

.about-quote {
  margin-top: 0.5rem;
  max-width: 36rem;
  border-left: 3px solid var(--color-primary);
  border-radius: 0 0.75rem 0.75rem 0;
  background: color-mix(in oklch, var(--color-primary) 6%, var(--color-surface));
  padding: 1.25rem 1.5rem;
  font-size: 1.05rem;
  font-style: italic;
  line-height: 1.65;
  color: var(--color-foreground);
  box-shadow: 0 4px 20px -12px color-mix(in oklch, var(--color-primary) 40%, transparent);
}

.about-emoji {
  display: grid;
  place-items: center;
  height: 2.75rem;
  width: 2.75rem;
  flex-shrink: 0;
  border-radius: 0.75rem;
  background: color-mix(in oklch, var(--color-primary) 10%, var(--color-surface-elevated));
  font-size: 1.35rem;
}

/* Timeline */
.about-timeline {
  position: relative;
  padding-left: 1.75rem;
}

.about-timeline__item {
  position: relative;
  padding-bottom: 2rem;
}

.about-timeline__item.is-last {
  padding-bottom: 0;
}

.about-timeline__item:not(.is-last)::before {
  content: '';
  position: absolute;
  left: -1.22rem;
  top: 1.1rem;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    to bottom,
    color-mix(in oklch, var(--color-primary) 50%, transparent),
    color-mix(in oklch, var(--color-border) 60%, transparent)
  );
}

.about-timeline__dot {
  position: absolute;
  left: -1.75rem;
  top: 0.35rem;
  height: 12px;
  width: 12px;
  border-radius: 9999px;
  border: 2px solid var(--color-primary);
  background: var(--color-background);
  box-shadow: 0 0 10px color-mix(in oklch, var(--color-primary) 45%, transparent);
}

.about-timeline__item.is-last .about-timeline__dot {
  background: var(--color-primary);
}

.about-timeline__text {
  display: block;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-foreground);
}

.about-timeline__item.is-last .about-timeline__text {
  color: var(--color-primary);
  font-style: italic;
}

/* Stats */
.about-stat-card {
  border-radius: 1rem;
  border: 1px solid var(--color-border);
  background: color-mix(in oklch, var(--color-surface) 90%, transparent);
  padding: 1.15rem;
  transition:
    transform 0.35s var(--ease-out-soft),
    border-color 0.35s ease;
}

.about-stat-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklch, var(--color-primary) 25%, var(--color-border));
}

.about-stat-card__icon {
  display: inline-flex;
  margin-bottom: 0.65rem;
  color: var(--color-primary);
}

/* Curiosidades */
.about-curiosity {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  border-radius: 1rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 1rem 1.15rem;
  transition: border-color 0.3s ease;
}

.about-curiosity:hover {
  border-color: color-mix(in oklch, var(--color-primary) 22%, var(--color-border));
}

/* Valores */
.about-value-chip {
  display: inline-flex;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 0.5rem 1.1rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-foreground);
  transition:
    transform 0.3s var(--ease-out-soft),
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.about-value-chip:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklch, var(--color-primary) 35%, var(--color-border));
  background: color-mix(in oklch, var(--color-primary) 6%, var(--color-surface));
}

/* Tech chips */
.about-tech-chip {
  display: inline-flex;
  border-radius: 0.5rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface-elevated);
  padding: 0.3rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-foreground);
  transition: border-color 0.25s ease;
}

.about-tech-chip:hover {
  border-color: color-mix(in oklch, var(--color-primary) 30%, var(--color-border));
}

@media (prefers-reduced-motion: reduce) {
  .about-stat-card:hover,
  .about-value-chip:hover {
    transform: none;
  }
}
</style>
