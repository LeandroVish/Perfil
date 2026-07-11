import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useProfileStore } from '@/stores/profile'

export function usePageMeta(title?: string, description?: string) {
  const { profile } = useProfileStore()

  useHead({
    title: computed(() => (title ? `${title} | ${profile.name}` : profile.name)),
    meta: [
      {
        name: 'description',
        content: computed(() => description ?? profile.tagline),
      },
    ],
  })
}
