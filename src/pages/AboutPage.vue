<script setup lang="ts">
import { computed } from 'vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useProfileStore } from '@/stores/profile'

const { profile } = useProfileStore()

usePageMeta('Sobre')

const prompt = computed(() => `visitante@${profile.name.toLowerCase()}:~$`)

const lines = computed(() => [
  { cmd: 'whoami', out: [`${profile.name} — ${profile.title}`] },
  { cmd: 'cat sobre.txt', out: [profile.bio] },
  { cmd: 'ls skills/', out: [profile.skills.map((s) => `${s.name} (${s.level}%)`).join('   ')] },
  {
    cmd: 'cat experiencia.log',
    out: profile.experience.map((e) => `[${e.period}] ${e.role} @ ${e.company} — ${e.description}`),
  },
  { cmd: 'echo $LOCALIZACAO', out: [profile.location] },
])
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-12 sm:px-6">
    <!-- Janela de terminal -->
    <div
      class="overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
      v-motion
      :initial="{ opacity: 0, y: 20 }"
      :enter="{ opacity: 1, y: 0 }"
    >
      <!-- Barra superior -->
      <div class="flex items-center gap-2 border-b border-border bg-surface-elevated px-4 py-3">
        <span class="h-3 w-3 rounded-full bg-red-500" />
        <span class="h-3 w-3 rounded-full bg-yellow-500" />
        <span class="h-3 w-3 rounded-full bg-green-500" />
        <span class="ml-3 text-xs text-muted">{{ prompt }} sobre-mim</span>
      </div>

      <!-- Corpo do terminal -->
      <div class="space-y-4 p-5 text-sm leading-relaxed sm:p-6 sm:text-base">
        <p class="text-muted">
          # Bem-vindo ao meu terminal. Digite <span class="text-accent">help</span> para navegar... brincadeira, é só ler. :)
        </p>

        <div
          v-for="(line, index) in lines"
          :key="line.cmd"
          v-motion
          :initial="{ opacity: 0, x: -12 }"
          :enter="{ opacity: 1, x: 0, transition: { delay: 150 + index * 250 } }"
        >
          <p class="flex flex-wrap gap-2">
            <span class="text-accent">{{ prompt }}</span>
            <span class="text-foreground">{{ line.cmd }}</span>
          </p>
          <p
            v-for="(out, i) in line.out"
            :key="i"
            class="pl-2 text-muted"
          >
            {{ out }}
          </p>
        </div>

        <p class="flex items-center gap-2">
          <span class="text-accent">{{ prompt }}</span>
          <span class="inline-block h-4 w-2 animate-caret bg-primary" />
        </p>
      </div>
    </div>
  </section>
</template>
