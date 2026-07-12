import { defineStore } from 'pinia'
import { reactive, watch } from 'vue'
import { getProfile } from '@/data/profile'
import type { Profile } from '@/types/profile'
import { i18n } from '@/i18n'

export const useProfileStore = defineStore('profile', () => {
  const locale = i18n.global.locale

  const clone = (value: string) =>
    structuredClone(getProfile(value)) as Profile

  const profile = reactive<Profile>(clone(locale.value))

  watch(locale, (value) => {
    Object.assign(profile, clone(value))
  })

  return { profile }
})
