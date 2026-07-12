<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageMeta } from '@/composables/usePageMeta'
import { useSound } from '@/composables/useSound'
import { useProfileStore } from '@/stores/profile'
import { thoughtsByRealm } from '@/data/thoughts'
import ThoughtBlock from '@/components/thoughts/ThoughtBlock.vue'

const { t, tm } = useI18n()
const { playClick, playPortal } = useSound()

usePageMeta(() => t('meta.thoughts'))

const { profile } = useProfileStore()

const overworld = computed(() => thoughtsByRealm('overworld'))
const overworldSection = ref<HTMLElement | null>(null)

const scene = "url('/gallery/4K%20Minecraft%20Nature.jpeg')"

const splash = computed(() => {
  const list = tm('thoughts.splashes') as unknown as string[]
  return list[Math.floor(Math.random() * list.length)]
})

function scrollToOverworld() {
  playClick()
  overworldSection.value?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div>
    <!-- MENU PRINCIPAL estilo Minecraft -->
    <section
      class="relative flex min-h-[calc(100dvh-64px)] items-center justify-center bg-cover bg-center px-4 py-16"
      :style="{ backgroundImage: scene }"
    >
      <!-- escurecimento do fundo (como o menu do MC) -->
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/55" />

      <div class="relative w-full max-w-md text-center">
        <!-- Logo + splash -->
        <div class="relative mb-10">
          <h1
            class="mc-logo text-3xl leading-tight sm:text-4xl"
            v-motion
            :initial="{ opacity: 0, y: -20 }"
            :enter="{ opacity: 1, y: 0 }"
          >
            PENSA<br />MENTOS
          </h1>
          <p class="mt-3 font-pixel text-[0.6rem] text-[#d7d7d7] drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">
            {{ t('thoughts.edition') }}
          </p>
          <span
            class="animate-splash mc-splash absolute -right-2 -top-2 text-[0.6rem] sm:text-xs"
          >
            {{ splash }}
          </span>
        </div>

        <!-- Botões de pedra -->
        <div
          class="space-y-3"
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { delay: 150 } }"
        >
          <button type="button" class="mc-btn w-full" @click="scrollToOverworld">
            {{ t('thoughts.overworldBtn') }}
          </button>

          <RouterLink to="/pensamentos/nether" class="mc-btn w-full" @click="playPortal">
            {{ t('thoughts.netherBtn') }}
          </RouterLink>

          <RouterLink to="/pensamentos/the-end" class="mc-btn w-full" @click="playPortal">
            {{ t('thoughts.endBtn') }}
          </RouterLink>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <RouterLink to="/sobre" class="mc-btn" @click="playClick">{{ t('thoughts.aboutBtn') }}</RouterLink>
            <RouterLink to="/" class="mc-btn" @click="playClick">{{ t('thoughts.homeBtn') }}</RouterLink>
          </div>
        </div>

        <p class="mt-8 font-pixel text-[0.5rem] text-white/70 drop-shadow-[1px_1px_0_rgba(0,0,0,0.7)]">
          {{ t('thoughts.versionBy', { name: profile.name }) }}
        </p>
      </div>
    </section>

    <!-- INVENTÁRIO DE PENSAMENTOS (Overworld) -->
    <section
      ref="overworldSection"
      class="mx-auto max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <h2
        class="mb-8 text-center font-pixel text-lg text-primary drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] sm:text-2xl"
      >
        {{ t('thoughts.overworld') }}
      </h2>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ThoughtBlock
          v-for="(thought, index) in overworld"
          :key="thought.id"
          :thought="thought"
          :index="index"
        />
      </div>
    </section>
  </div>
</template>
