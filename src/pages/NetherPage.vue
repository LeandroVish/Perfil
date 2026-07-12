<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, Flame } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { thoughtsByRealm } from '@/data/thoughts'
import ThoughtBlock from '@/components/thoughts/ThoughtBlock.vue'
import RealmBackground from '@/components/thoughts/RealmBackground.vue'

const { t } = useI18n()

usePageMeta(() => t('meta.nether'))

const items = computed(() => thoughtsByRealm('nether'))

const netherBlocks = [
  '/gallery/Minecraft%20Netherrack%20Block%20Texture%20Pixel%20Art.jpeg',
  '/gallery/blocks/nether-bricks.png',
  '/gallery/blocks/soul-sand.png',
  '/gallery/blocks/glowstone.png',
]
</script>

<template>
  <section class="relative mx-auto max-w-5xl px-4 py-12 sm:px-6">
    <RealmBackground variant="nether" :blocks="netherBlocks" />

    <RouterLink
      to="/pensamentos"
      class="mb-8 inline-flex items-center gap-2 text-lg text-muted transition-colors hover:text-foreground font-pixel-body"
    >
      <ArrowLeft :size="18" />
      {{ t('thoughts.backToOverworld') }}
    </RouterLink>

    <header
      class="mc-hero mc-hero--nether relative overflow-hidden rounded-2xl"
      v-motion
      :initial="{ opacity: 0, y: 24 }"
      :enter="{ opacity: 1, y: 0 }"
    >
      <div class="mc-hero__bg" :style="{ backgroundImage: `url('${netherBlocks[0]}')` }" />
      <div class="mc-hero__scrim" />
      <div class="mc-hero__glow" />

      <div class="relative z-10 flex flex-col items-center gap-5 px-6 py-14 text-center sm:py-20">
        <span class="mc-hero__icon animate-float-y">
          <Flame :size="42" />
        </span>
        <h1 class="mc-hero__title font-pixel text-3xl sm:text-5xl">Nether</h1>
        <p class="mx-auto max-w-2xl text-lg text-white/85 font-pixel-body sm:text-xl">
          {{ t('thoughts.netherIntro') }}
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
    0 22px 60px -24px rgba(0, 0, 0, 0.8);
}

.mc-hero__bg {
  position: absolute;
  inset: 0;
  background-size: 88px;
  image-rendering: pixelated;
  opacity: 0.55;
}

.mc-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to bottom,
      oklch(0.16 0.07 25 / 0.82),
      oklch(0.2 0.09 30 / 0.55) 55%,
      oklch(0.14 0.06 25 / 0.9)
    );
}

/* Brilho de lava pulsando na base */
.mc-hero--nether .mc-hero__glow {
  position: absolute;
  inset-inline: 0;
  bottom: -30%;
  height: 70%;
  background: radial-gradient(
    60% 100% at 50% 100%,
    rgba(251, 146, 60, 0.55),
    rgba(220, 38, 38, 0.25) 45%,
    transparent 72%
  );
  filter: blur(6px);
  animation: hero-pulse 4.5s var(--ease-in-out-soft) infinite;
}

.mc-hero__icon {
  display: flex;
  height: 5rem;
  width: 5rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  color: #fff;
}

.mc-hero--nether .mc-hero__icon {
  background: linear-gradient(to bottom right, #f97316, #b91c1c);
  box-shadow:
    0 0 34px rgba(251, 146, 60, 0.7),
    inset 0 0 0 2px rgba(255, 255, 255, 0.15);
}

.mc-hero__title {
  line-height: 1.1;
  color: #fff;
}

.mc-hero--nether .mc-hero__title {
  text-shadow:
    2px 2px 0 rgba(0, 0, 0, 0.6),
    0 0 22px rgba(251, 146, 60, 0.75);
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
    opacity: 0.75;
    transform: scaleY(1);
  }
  50% {
    opacity: 1;
    transform: scaleY(1.12);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mc-hero__glow {
    animation: none;
  }
}
</style>
