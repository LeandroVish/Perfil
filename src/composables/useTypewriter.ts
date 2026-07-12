import { onBeforeUnmount, ref, toValue, watch } from 'vue'
import type { MaybeRefOrGetter, Ref } from 'vue'

interface TypewriterOptions {
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
  loop?: boolean
}

export function useTypewriter(
  words: MaybeRefOrGetter<string[]>,
  options: TypewriterOptions = {},
) {
  const { typeSpeed = 90, deleteSpeed = 45, pause = 1400, loop = true } = options

  const output: Ref<string> = ref('')
  let wordIndex = 0
  let charIndex = 0
  let deleting = false
  let timer: ReturnType<typeof setTimeout> | undefined

  function tick() {
    const list = toValue(words)
    const word = list[wordIndex] ?? ''

    if (!deleting) {
      output.value = word.slice(0, charIndex + 1)
      charIndex++

      if (charIndex === word.length) {
        if (!loop && wordIndex === list.length - 1) return
        deleting = true
        timer = setTimeout(tick, pause)
        return
      }
    } else {
      output.value = word.slice(0, charIndex - 1)
      charIndex--

      if (charIndex === 0) {
        deleting = false
        wordIndex = (wordIndex + 1) % list.length
      }
    }

    timer = setTimeout(tick, deleting ? deleteSpeed : typeSpeed)
  }

  function start() {
    stop()
    wordIndex = 0
    charIndex = 0
    deleting = false
    output.value = ''
    tick()
  }

  function stop() {
    if (timer) clearTimeout(timer)
  }

  watch(
    () => toValue(words).join('|'),
    () => start(),
    { immediate: true },
  )

  onBeforeUnmount(stop)

  return { output }
}
