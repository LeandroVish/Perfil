<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const emit = defineEmits<{ finish: [] }>()
const { t } = useI18n()

type Phase = 'black' | 'welcome' | 'about' | 'rising' | 'covered' | 'draining' | 'done'

const phase = ref<Phase>('black')
const timers: ReturnType<typeof setTimeout>[] = []

function schedule(fn: () => void, delay: number) {
  timers.push(setTimeout(fn, delay))
}

onMounted(() => {
  schedule(() => (phase.value = 'welcome'), 300)
  schedule(() => (phase.value = 'about'), 2400)
  schedule(() => (phase.value = 'rising'), 4400)
  schedule(() => (phase.value = 'covered'), 5900)
  schedule(() => (phase.value = 'draining'), 6500)
  schedule(() => {
    phase.value = 'done'
    emit('finish')
  }, 8000)
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
})
</script>

<template>
  <div
    class="intro"
    :class="[`intro--${phase}`]"
    role="presentation"
    aria-hidden="true"
  >
    <div class="intro__backdrop" />

    <div class="intro__texts">
      <p class="intro__line intro__line--welcome">{{ t('intro.welcome') }}</p>
      <p class="intro__line intro__line--about">{{ t('intro.about') }}</p>
    </div>

    <div class="intro__water">
      <svg
        class="intro__wave intro__wave--back"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C240,90 480,-10 720,35 C960,80 1200,10 1440,45 L1440,100 L0,100 Z
             M1440,40 C1680,90 1920,-10 2160,35 C2400,80 2640,10 2880,45 L2880,100 L1440,100 Z"
        />
      </svg>
      <svg
        class="intro__wave intro__wave--front"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,55 C300,15 560,95 840,55 C1080,20 1260,70 1440,50 L1440,100 L0,100 Z
             M1440,55 C1740,15 2000,95 2280,55 C2520,20 2700,70 2880,50 L2880,100 L1440,100 Z"
        />
      </svg>
      <div class="intro__water-body" />
    </div>

    <div class="intro__navbar">
      <span class="intro__brand">Perfil</span>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 80;
  overflow: hidden;
  pointer-events: auto;
}

.intro--done {
  pointer-events: none;
}

/* Fundo preto que segura os textos e some quando a onda cobre a tela */
.intro__backdrop {
  position: absolute;
  inset: 0;
  background: #050505;
  transition: opacity 0.6s ease;
}

.intro--draining .intro__backdrop,
.intro--done .intro__backdrop {
  opacity: 0;
}

/* Textos de boas-vindas */
.intro__texts {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 1.5rem;
}

.intro__line {
  position: absolute;
  max-width: 90vw;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-size: clamp(1.8rem, 6vw, 3.75rem);
  background: linear-gradient(120deg, var(--color-primary), var(--color-accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0;
  transform: translateY(24px) scale(0.98);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}

.intro--welcome .intro__line--welcome {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.intro--about .intro__line--welcome {
  opacity: 0;
  transform: translateY(-24px) scale(1.02);
}

.intro--about .intro__line--about,
.intro--rising .intro__line--about {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.intro--rising .intro__line--about {
  opacity: 0;
  transform: translateY(-24px) scale(1.02);
  transition-delay: 0.1s;
}

/* Massa de água que sobe e desce */
.intro__water {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 0;
  transition: height 1.5s cubic-bezier(0.65, 0, 0.35, 1);
  will-change: height;
}

.intro--rising .intro__water,
.intro--covered .intro__water {
  height: 115dvh;
}

.intro--draining .intro__water,
.intro--done .intro__water {
  height: 0;
  transition: height 1.5s cubic-bezier(0.65, 0, 0.35, 1);
}

.intro__water-body {
  position: absolute;
  inset: 0;
  top: 60px;
  background: linear-gradient(180deg, var(--color-primary), var(--color-accent));
}

.intro__wave {
  position: absolute;
  left: 0;
  top: 0;
  width: 200%;
  height: 90px;
}

.intro__wave path {
  fill: var(--color-primary);
}

.intro__wave--back {
  opacity: 0.55;
  animation: intro-wave 7s linear infinite;
}

.intro__wave--front {
  top: 12px;
  animation: intro-wave 4.5s linear infinite reverse;
}

.intro__wave--front path {
  fill: var(--color-accent);
  opacity: 0.9;
}

@keyframes intro-wave {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* Barra que "solidifica" no topo virando a navbar */
.intro__navbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 68px;
  display: flex;
  align-items: center;
  padding: 0 1.5rem;
  background: linear-gradient(180deg, var(--color-primary), var(--color-accent));
  transform: translateY(-100%);
  opacity: 0;
  transition:
    transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.4s ease;
}

.intro--covered .intro__navbar,
.intro--draining .intro__navbar {
  transform: translateY(0);
  opacity: 1;
}

.intro--done .intro__navbar {
  transform: translateY(0);
  opacity: 0;
  transition:
    opacity 0.5s ease,
    transform 0.5s ease;
}

.intro__brand {
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-primary-foreground);
}

@media (prefers-reduced-motion: reduce) {
  .intro__wave--back,
  .intro__wave--front {
    animation: none;
  }
}
</style>
