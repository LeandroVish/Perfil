import { useHead } from '@unhead/vue'
import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useProfileStore } from '@/stores/profile'

export function usePageMeta(
  title?: MaybeRefOrGetter<string | undefined>,
  description?: MaybeRefOrGetter<string | undefined>,
) {
  const { profile } = useProfileStore()

  useHead({
    title: computed(() => {
      const t = toValue(title)
      return t ? `${t} | ${profile.name}` : profile.name
    }),
    meta: [
      {
        name: 'description',
        content: computed(() => toValue(description) ?? profile.tagline),
      },
    ],
  })
}
