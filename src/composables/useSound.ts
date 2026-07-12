// Reprodução leve de efeitos sonoros. Mantém um Audio base em cache por arquivo
// e clona para permitir toques sobrepostos sem recarregar o áudio.
const cache = new Map<string, HTMLAudioElement>()

export const SOUNDS = {
  click: '/sons/minecraft-click-menu.mp3',
  portal: '/sons/portail-du-nether.mp3',
} as const

function playSound(src: string, volume = 0.5) {
  if (typeof Audio === 'undefined') return
  try {
    let base = cache.get(src)
    if (!base) {
      base = new Audio(src)
      base.preload = 'auto'
      cache.set(src, base)
    }
    const node = base.cloneNode() as HTMLAudioElement
    node.volume = volume
    void node.play().catch(() => {})
  } catch {
    /* silencioso: áudio é apenas um extra */
  }
}

export function useSound() {
  return {
    playClick: () => playSound(SOUNDS.click, 0.55),
    playPortal: () => playSound(SOUNDS.portal, 0.5),
  }
}
