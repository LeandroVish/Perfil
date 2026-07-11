<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, Clock, Copy, ExternalLink, Mail, MapPin, MessageCircle, Send } from '@lucide/vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { useProfileStore } from '@/stores/profile'
import BaseButton from '@/components/ui/BaseButton.vue'
import BrandIcon from '@/components/ui/BrandIcon.vue'

const { t } = useI18n()
const { profile } = useProfileStore()

usePageMeta(t('contact.title'))

const copied = ref(false)
const form = ref({ name: '', subject: '', message: '' })

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 2000)
  } catch {
    /* fallback silencioso */
  }
}

function sendMessage() {
  const { name, subject, message } = form.value
  const body = [
    message,
    '',
    '—',
    name ? `Enviado por: ${name}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)

  const qs = params.toString()
  window.location.href = `mailto:${profile.email}${qs ? `?${qs}` : ''}`
}
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- Fundo animado -->
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="animate-blob absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div class="animate-blob absolute right-0 top-32 h-80 w-80 rounded-full bg-accent/15 blur-3xl" style="animation-delay: -5s" />
      <div class="animate-blob absolute bottom-10 left-1/2 h-64 w-64 rounded-full bg-primary/10 blur-3xl" style="animation-delay: -10s" />
    </div>

    <section class="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <!-- Cabeçalho -->
      <header
        class="text-center"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0 }"
      >
        <span
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
        >
          <span class="h-2 w-2 animate-pulse rounded-full bg-primary" />
          {{ t('contact.availability') }}
        </span>
        <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {{ t('contact.title') }}
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-muted">
          {{ t('contact.subtitle') }}
        </p>
      </header>

      <!-- Info rápida -->
      <div
        class="mt-10 grid gap-4 sm:grid-cols-3"
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :enter="{ opacity: 1, y: 0, transition: { delay: 100 } }"
      >
        <div class="flex items-center gap-3 rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-sm">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MapPin :size="18" />
          </span>
          <div>
            <p class="text-xs font-medium uppercase tracking-wider text-muted">{{ t('contact.location') }}</p>
            <p class="font-medium text-foreground">{{ profile.location }}</p>
          </div>
        </div>
        <div class="flex items-center gap-3 rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-sm">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Clock :size="18" />
          </span>
          <div>
            <p class="text-xs font-medium uppercase tracking-wider text-muted">{{ t('contact.responseTime') }}</p>
            <p class="font-medium text-foreground">{{ profile.contact.responseTime }}</p>
          </div>
        </div>
        <div class="flex items-center gap-3 rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-sm">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Mail :size="18" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-xs font-medium uppercase tracking-wider text-muted">{{ t('contact.email') }}</p>
            <p class="truncate font-medium text-foreground">{{ profile.email }}</p>
          </div>
        </div>
      </div>

      <div class="mt-10 grid gap-8 lg:grid-cols-5">
        <!-- Coluna esquerda: e-mail + redes -->
        <div class="space-y-6 lg:col-span-2">
          <!-- Card de e-mail -->
          <article
            class="rounded-2xl border border-border bg-surface p-6 shadow-sm"
            v-motion
            :initial="{ opacity: 0, x: -16 }"
            :enter="{ opacity: 1, x: 0, transition: { delay: 150 } }"
          >
            <div class="flex items-center gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white">
                <Mail :size="22" />
              </span>
              <div>
                <h2 class="text-lg font-semibold text-foreground">{{ t('contact.email') }}</h2>
                <p class="text-sm text-muted">{{ profile.email }}</p>
              </div>
            </div>
            <div class="mt-5 flex flex-wrap gap-2">
              <BaseButton :href="`mailto:${profile.email}`" size="sm">
                <Send :size="14" />
                {{ t('contact.sendEmail') }}
              </BaseButton>
              <button
                type="button"
                class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                @click="copyEmail"
              >
                <Check v-if="copied" :size="14" class="text-primary" />
                <Copy v-else :size="14" />
                {{ copied ? t('contact.copied') : t('contact.copyEmail') }}
              </button>
            </div>
          </article>

          <!-- Redes sociais -->
          <article
            class="rounded-2xl border border-border bg-surface p-6 shadow-sm"
            v-motion
            :initial="{ opacity: 0, x: -16 }"
            :enter="{ opacity: 1, x: 0, transition: { delay: 220 } }"
          >
            <h2 class="text-lg font-semibold text-foreground">{{ t('contact.socials') }}</h2>
            <ul class="mt-4 space-y-2">
              <li v-for="social in profile.socials" :key="social.id">
                <a
                  :href="social.url"
                  :target="social.icon === 'mail' ? undefined : '_blank'"
                  rel="noopener noreferrer"
                  class="group flex cursor-pointer items-center justify-between rounded-xl border border-transparent px-3 py-3 transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out will-change-transform hover:-translate-y-0.5 hover:scale-[1.02] hover:border-border hover:bg-surface-elevated hover:shadow-[0_6px_20px_-8px_color-mix(in_oklch,var(--color-primary)_60%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span class="flex items-center gap-3">
                    <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <BrandIcon :name="social.icon" :size="16" />
                    </span>
                    <span class="font-medium text-foreground">{{ social.label }}</span>
                  </span>
                  <span class="flex items-center gap-1 text-xs text-muted transition-colors group-hover:text-primary">
                    {{ t('contact.visit') }}
                    <ExternalLink :size="12" />
                  </span>
                </a>
              </li>
            </ul>
          </article>

          <!-- Aberto a -->
          <article
            class="rounded-2xl border border-border bg-surface p-6 shadow-sm"
            v-motion
            :initial="{ opacity: 0, x: -16 }"
            :enter="{ opacity: 1, x: 0, transition: { delay: 290 } }"
          >
            <h2 class="text-lg font-semibold text-foreground">{{ t('contact.openTo') }}</h2>
            <ul class="mt-4 space-y-2">
              <li
                v-for="item in profile.contact.openTo"
                :key="item"
                class="flex items-center gap-2 text-sm text-muted"
              >
                <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {{ item }}
              </li>
            </ul>
          </article>
        </div>

        <!-- Coluna direita: formulário -->
        <article
          class="rounded-2xl border border-border bg-surface p-6 shadow-sm lg:col-span-3"
          v-motion
          :initial="{ opacity: 0, x: 16 }"
          :enter="{ opacity: 1, x: 0, transition: { delay: 200 } }"
        >
          <div class="mb-6 flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <MessageCircle :size="20" />
            </span>
            <h2 class="text-lg font-semibold text-foreground">{{ t('contact.writeMessage') }}</h2>
          </div>

          <form class="space-y-4" @submit.prevent="sendMessage">
            <div>
              <label for="contact-name" class="mb-1.5 block text-sm font-medium text-foreground">
                {{ t('contact.formName') }}
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                class="w-full rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
                :placeholder="t('contact.formName')"
              />
            </div>

            <div>
              <label for="contact-subject" class="mb-1.5 block text-sm font-medium text-foreground">
                {{ t('contact.formSubject') }}
              </label>
              <input
                id="contact-subject"
                v-model="form.subject"
                type="text"
                class="w-full rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
                :placeholder="t('contact.formSubject')"
              />
            </div>

            <div>
              <label for="contact-message" class="mb-1.5 block text-sm font-medium text-foreground">
                {{ t('contact.formMessage') }}
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="6"
                required
                class="w-full resize-y rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
                :placeholder="t('contact.formMessage')"
              />
            </div>

            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-xs text-muted">{{ t('contact.formHint') }}</p>
              <BaseButton type="submit" size="lg">
                <Send :size="16" />
                {{ t('contact.formSend') }}
              </BaseButton>
            </div>
          </form>
        </article>
      </div>
    </section>
  </div>
</template>
