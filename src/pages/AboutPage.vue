<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { usePageMeta } from '@/composables/usePageMeta'
import { useProfileStore } from '@/stores/profile'

const { profile } = useProfileStore()
const router = useRouter()

usePageMeta('Sobre')

type Tone = 'cmd' | 'out' | 'muted' | 'accent' | 'primary' | 'error'

interface Entry {
  id: number
  tone: Tone
  text: string
}

interface CommandResult {
  lines?: { tone: Tone; text: string }[]
  clear?: boolean
  navigate?: string
}

const prompt = computed(() => `visitante@${profile.name.toLowerCase()}:~$`)
const hobbies = computed(() => profile.interests.map((i) => i.label).join(', '))

const entries = ref<Entry[]>([])
const input = ref('')
const history = ref<string[]>([])
const histPos = ref(0)
const bodyRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
let uid = 0

function out(tone: Tone, text: string) {
  return { tone, text }
}

const commands: Record<string, { desc: string; run: (args: string[]) => CommandResult }> = {
  help: {
    desc: 'mostra a lista de comandos',
    run: () => ({
      lines: [
        out('primary', 'Comandos disponíveis:'),
        ...Object.entries(commandMeta).map(([name, desc]) => out('out', `  ${name.padEnd(12)} ${desc}`)),
        out('muted', "Dica: use ↑/↓ para navegar no histórico e 'clear' para limpar."),
      ],
    }),
  },
  whoami: {
    desc: 'quem sou eu',
    run: () => ({ lines: [out('out', `${profile.name} — ${profile.title}`)] }),
  },
  sobre: {
    desc: 'um resumo sobre mim',
    run: () => ({ lines: [out('out', profile.bio)] }),
  },
  skills: {
    desc: 'minhas habilidades',
    run: () => ({
      lines: profile.skills.map((s) => {
        const filled = Math.round(s.level / 10)
        const bar = '█'.repeat(filled) + '░'.repeat(10 - filled)
        return out('out', `${s.name.padEnd(16)} [${bar}] ${s.level}%`)
      }),
    }),
  },
  exp: {
    desc: 'minha experiência',
    run: () => ({
      lines: profile.experience.map((e) =>
        out('out', `[${e.period}] ${e.role} @ ${e.company} — ${e.description}`),
      ),
    }),
  },
  foco: {
    desc: 'no que estou focado agora',
    run: () => ({ lines: profile.currentFocus.map((f) => out('out', `→ ${f}`)) }),
  },
  gostos: {
    desc: 'música, filmes, jogos...',
    run: () => ({
      lines: profile.interests.map((i) =>
        out('out', `${i.label.padEnd(10)} ${i.items.map((it) => it.name).join(', ')}`),
      ),
    }),
  },
  redes: {
    desc: 'minhas redes sociais',
    run: () => ({ lines: profile.socials.map((s) => out('accent', `${s.label}: ${s.url}`)) }),
  },
  funfacts: {
    desc: 'curiosidades',
    run: () => ({ lines: profile.funFacts.map((f) => out('out', `${f.label} = ${f.value}`)) }),
  },
  stack: {
    desc: 'minha stack',
    run: () => ({ lines: [out('out', profile.stack.join('  ·  '))] }),
  },
  neofetch: {
    desc: 'ficha do sistema',
    run: () => ({
      lines: [
        out('primary', '   /\\_/\\'),
        out('primary', '  ( ^.^ )   user:    ' + profile.name),
        out('primary', '   > ^ <    role:    ' + profile.title),
        out('out', '            local:   ' + profile.location),
        out('out', '            stack:   ' + profile.stack.join(', ')),
        out('out', '            hobbies: ' + hobbies.value),
      ],
    }),
  },
  ls: {
    desc: 'lista os "arquivos"',
    run: () => ({
      lines: [
        out('accent', 'sobre.txt   foco-atual.txt   experiencia.log'),
        out('accent', 'skills/     redes/           gostos/'),
      ],
    }),
  },
  date: {
    desc: 'data e hora atuais',
    run: () => ({ lines: [out('out', new Date().toLocaleString('pt-BR'))] }),
  },
  echo: {
    desc: 'repete um texto',
    run: (args) => ({ lines: [out('out', args.join(' '))] }),
  },
  cd: {
    desc: 'navega (ex: cd pensamentos)',
    run: (args) => {
      const dest = (args[0] ?? '').toLowerCase().replace(/\/$/, '')
      const routes: Record<string, string> = {
        '': '/',
        '~': '/',
        '/': '/',
        pensamentos: '/pensamentos',
        nether: '/pensamentos/nether',
        end: '/pensamentos/the-end',
        'the-end': '/pensamentos/the-end',
        contato: '/contato',
        home: '/',
        inicio: '/',
      }
      if (dest in routes) {
        return { lines: [out('muted', `entrando em ${dest || '~'}...`)], navigate: routes[dest] }
      }
      return { lines: [out('error', `cd: ${dest}: diretório não encontrado`)] }
    },
  },
  sudo: {
    desc: 'tentativa nobre',
    run: () => ({ lines: [out('error', 'usuário não está no sudoers. Este incidente será reportado. 😏')] }),
  },
  clear: {
    desc: 'limpa a tela',
    run: () => ({ clear: true }),
  },
}

const aliases: Record<string, string> = {
  about: 'sobre',
  experiencia: 'exp',
  focus: 'foco',
  interests: 'gostos',
  socials: 'redes',
  cls: 'clear',
}

const commandMeta: Record<string, string> = Object.fromEntries(
  Object.entries(commands).map(([name, c]) => [name, c.desc]),
)

function push(tone: Tone, text: string) {
  entries.value.push({ id: uid++, tone, text })
}

function runLine(raw: string) {
  const line = raw.trim()
  push('cmd', line)

  if (!line) return

  history.value.push(line)
  histPos.value = history.value.length

  const [name, ...args] = line.split(/\s+/)
  const key = aliases[name.toLowerCase()] ?? name.toLowerCase()
  const command = commands[key]

  if (!command) {
    push('error', `${name}: comando não encontrado. Digite 'help'.`)
    return
  }

  const result = command.run(args)

  if (result.clear) {
    entries.value = []
    return
  }

  result.lines?.forEach((l) => push(l.tone, l.text))

  if (result.navigate) {
    const path = result.navigate
    window.setTimeout(() => router.push(path), 500)
  }
}

function onSubmit() {
  runLine(input.value)
  input.value = ''
}

function onArrowUp() {
  if (!history.value.length) return
  histPos.value = Math.max(0, histPos.value - 1)
  input.value = history.value[histPos.value] ?? ''
}

function onArrowDown() {
  if (!history.value.length) return
  histPos.value = Math.min(history.value.length, histPos.value + 1)
  input.value = history.value[histPos.value] ?? ''
}

function focusInput() {
  inputRef.value?.focus()
}

const toneClass: Record<Tone, string> = {
  cmd: 'text-foreground',
  out: 'text-muted',
  muted: 'text-muted/70',
  accent: 'text-accent',
  primary: 'text-primary',
  error: 'text-red-400',
}

watch(
  () => entries.value.length,
  () => {
    nextTick(() => {
      if (bodyRef.value) bodyRef.value.scrollTop = bodyRef.value.scrollHeight
    })
  },
)

onMounted(() => {
  push('muted', `Bem-vindo ao terminal de ${profile.name}. (v1.0)`)
  runLine('neofetch')
  push('muted', "Digite 'help' para ver os comandos. Experimente 'cd pensamentos'.")
  focusInput()
})
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-12 sm:px-6">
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
        <span class="ml-3 text-xs text-muted">{{ prompt }} ~/sobre-mim</span>
      </div>

      <!-- Corpo do terminal -->
      <div
        ref="bodyRef"
        class="h-[60vh] cursor-text space-y-1 overflow-y-auto p-5 text-sm leading-relaxed sm:p-6 sm:text-base"
        @click="focusInput"
      >
        <TransitionGroup name="term">
          <p
            v-for="entry in entries"
            :key="entry.id"
            class="whitespace-pre-wrap break-words"
            :class="toneClass[entry.tone]"
          >
            <template v-if="entry.tone === 'cmd'">
              <span class="text-accent">{{ prompt }}</span>
              <span class="ml-2 text-foreground">{{ entry.text }}</span>
            </template>
            <template v-else>{{ entry.text }}</template>
          </p>
        </TransitionGroup>

        <!-- Linha de entrada -->
        <form class="flex items-center gap-2" @submit.prevent="onSubmit">
          <span class="shrink-0 text-accent">{{ prompt }}</span>
          <input
            ref="inputRef"
            v-model="input"
            type="text"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            class="w-full flex-1 border-none bg-transparent text-foreground caret-primary outline-none"
            @keydown.up.prevent="onArrowUp"
            @keydown.down.prevent="onArrowDown"
          />
        </form>
      </div>
    </div>

    <p class="mt-3 text-center text-xs text-muted">
      Terminal interativo — clique e digite <span class="text-accent">help</span>.
    </p>
  </section>
</template>

<style scoped>
.term-enter-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.term-enter-from {
  opacity: 0;
  transform: translateX(-6px);
}
</style>
