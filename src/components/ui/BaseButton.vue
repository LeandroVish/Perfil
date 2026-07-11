<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    href?: string
    to?: string
    type?: 'button' | 'submit'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
)

const variantClasses = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90',
  secondary: 'bg-surface-elevated text-foreground border border-border hover:bg-border/50',
  ghost: 'text-foreground hover:bg-surface-elevated',
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Ripple discreto usando o elemento clicado (funciona em button, <a> e RouterLink)
function ripple(event: MouseEvent) {
  if (prefersReduced) return

  const target = event.currentTarget as HTMLElement | null
  if (!target) return

  const rect = target.getBoundingClientRect()
  const diameter = Math.max(rect.width, rect.height)
  const circle = document.createElement('span')

  circle.className = 'btn-ripple'
  circle.style.width = circle.style.height = `${diameter}px`
  circle.style.left = `${event.clientX - rect.left - diameter / 2}px`
  circle.style.top = `${event.clientY - rect.top - diameter / 2}px`
  circle.addEventListener('animationend', () => circle.remove())

  target.appendChild(circle)
}
</script>

<template>
  <component
    :is="href ? 'a' : to ? 'RouterLink' : 'button'"
    :href="href"
    :to="to"
    :type="href || to ? undefined : type"
    class="btn inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-[transform,box-shadow,opacity,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 motion-reduce:transform-none motion-reduce:transition-none"
    :class="[variantClasses[variant], sizeClasses[size]]"
    @click="ripple"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  position: relative;
  overflow: hidden;
  will-change: transform;
}

.btn :deep(.btn-ripple) {
  position: absolute;
  border-radius: 9999px;
  background: currentColor;
  opacity: 0.22;
  transform: scale(0);
  pointer-events: none;
  animation: btn-ripple 0.6s ease-out;
}

@keyframes btn-ripple {
  to {
    transform: scale(2.4);
    opacity: 0;
  }
}
</style>
