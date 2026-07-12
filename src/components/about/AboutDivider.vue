<template>
  <div class="about-divider" aria-hidden="true">
    <span class="about-divider__line" />
    <span class="about-divider__dot" />
    <span class="about-divider__line" />
  </div>
</template>

<style scoped>
.about-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2.5rem 0;
}

.about-divider__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in oklch, var(--color-border) 80%, var(--color-primary) 20%),
    transparent
  );
}

.about-divider__dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: color-mix(in oklch, var(--color-primary) 70%, transparent);
  box-shadow: 0 0 12px color-mix(in oklch, var(--color-primary) 50%, transparent);
}
</style>
