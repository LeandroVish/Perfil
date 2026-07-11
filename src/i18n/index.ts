import { createI18n } from 'vue-i18n'
import { useStorage } from '@vueuse/core'
import ptBR from './locales/pt-BR.json'
import en from './locales/en.json'

const storedLocale = useStorage<'pt-BR' | 'en'>('locale', 'pt-BR')

export const i18n = createI18n({
  legacy: false,
  locale: storedLocale.value,
  fallbackLocale: 'pt-BR',
  messages: { 'pt-BR': ptBR, en },
})

export function setLocale(locale: 'pt-BR' | 'en') {
  storedLocale.value = locale
  i18n.global.locale.value = locale
}

export function getLocale() {
  return storedLocale.value
}
