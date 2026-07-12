<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, Sparkles } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { thoughtsByRealm } from '@/data/thoughts'
import ThoughtBlock from '@/components/thoughts/ThoughtBlock.vue'
import RealmBackground from '@/components/thoughts/RealmBackground.vue'

const { t } = useI18n()

usePageMeta(() => t('meta.end'))

const items = computed(() => thoughtsByRealm('the-end'))

const endBlocks = [
  '/gallery/Minecraft%20Endstone%20Block%20Texture%20Pixel%20Art.jpeg',
  '/gallery/blocks/end-stone-bricks.png',
  '/gallery/blocks/purpur.png',
  '/gallery/blocks/obsidian.png',
]
</script>

<template>
  <section class="relative mx-auto max-w-5xl px-4 py-12 sm:px-6">
    <RealmBackground variant="end" :blocks="endBlocks" />

    <RouterLink
      to="/pensamentos"
      class="mb-8 inline-flex items-center gap-2 text-lg text-muted transition-colors hover:text-foreground font-pixel-body"
    >
      <ArrowLeft :size="18" />
      {{ t('thoughts.backToOverworld') }}
    </RouterLink>

    <header
      class="mc-hero mc-hero--end relative overflow-hidden rounded-2xl"
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :enter="{ opacity: 1, y: 0 }"
    >
      <div class="mc-hero__bg" :style="{ backgroundImage: `url('${endBlocks[0]}')` }" />
      <div class="mc-hero__scrim" />
      <div class="mc-hero__glow" />

      <div class="relative z-10 flex flex-col items-center gap-5 px-6 py-14 text-center sm:py-20">
        <span class="mc-hero__icon animate-float-y">
          <Sparkles :size="42" />
        </span>
        <h1 class="mc-hero__title font-pixel text-3xl sm:text-5xl">The End</h1>
        <p class="mx-auto max-w-2xl text-lg text-white/85 font-pixel-body sm:text-xl">
          {{ t('thoughts.endIntro') }}
        </p>
        <span class="mc-hero__pill font-pixel-body">
          {{ items.length }} {{ t('thoughts.count') }}
        </span>
      </div>
    </header>

    <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <ThoughtBlock
        v-for="(thought, index) in items"
        :key="thought.id"
        :thought="thought"
        :index="index"
      />
    </div>
  </section>
</template>

<style scoped>
.mc-hero {
  border: 3px solid rgba(0, 0, 0, 0.45);
  box-shadow:
    inset 0 0 0 2px rgba(255, 255, 255, 0.06),
    0 22px 60px -24px rgba(0, 0, 0, 0.85);
}

.mc-hero__bg {
  position: absolute;
  inset: 0;
  background-size: 88px;
  image-rendering: pixelated;
  opacity: 0.5;
}

.mc-hero__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    oklch(0.13 0.06 300 / 0.82),
    oklch(0.17 0.07 300 / 0.55) 55%,
    oklch(0.11 0.05 300 / 0.92)
  );
}

/* Aura do void, brilho suave girando no centro */
.mc-hero--end .mc-hero__glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    50% 60% at 50% 45%,
    rgba(192, 132, 252, 0.4),
    rgba(129, 140, 248, 0.18) 45%,
    transparent 70%
  );
  filter: blur(4px);
  animation: hero-pulse 5.5s var(--ease-in-out-soft) infinite;
}

.mc-hero__icon {
  display: flex;
  height: 5rem;
  width: 5rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  color: oklch(0.95 0.12 100);
}

.mc-hero--end .mc-hero__icon {
  background: linear-gradient(to bottom right, #a855f7, #3730a3);
  box-shadow:
    0 0 34px rgba(168, 85, 247, 0.7),
    inset 0 0 0 2px rgba(255, 255, 255, 0.15);
}

.mc-hero__title {
  line-height: 1.1;
  color: #fff;
}

.mc-hero--end .mc-hero__title {
  text-shadow:
    2px 2px 0 rgba(0, 0, 0, 0.6),
    0 0 22px rgba(192, 132, 252, 0.8);
}

.mc-hero__pill {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  padding: 0.3rem 0.9rem;
  font-size: 0.9rem;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(4px);
}

@keyframes hero-pulse {
  0%,
  100% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mc-hero__glow {
    animation: none;
  }
}
</style>
