<script setup lang="ts">
import type { Component } from 'vue'
import { useI18n } from 'vue-i18n'
import { Film, Gamepad2, Music, Play, Sparkles, Star, Tv } from '@lucide/vue'
import type { Interest, MediaItem, SpotifyRow } from '@/data/interests'

defineProps<{
  categories: Interest[]
}>()

const { t } = useI18n()

const iconMap: Record<string, Component> = {
  music: Music,
  film: Film,
  tv: Tv,
  'gamepad-2': Gamepad2,
  sparkles: Sparkles,
}

const posterGradients: Record<string, string> = {
  movies: 'from-rose-600/80 to-red-800/80',
  series: 'from-amber-500/80 to-orange-700/80',
  anime: 'from-fuchsia-500/80 to-purple-800/80',
}

function iconFor(name: string): Component {
  return iconMap[name] ?? Sparkles
}

// Link do trailer: usa o link explícito ou busca no YouTube por "<título> trailer".
function trailerUrl(item: MediaItem, category: Interest): string {
  if (item.url) return item.url
  const extra = category.id === 'anime' ? ' anime' : category.id === 'series' ? ' série' : ''
  const query = `${item.title}${extra} trailer`
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}

// Link da música: usa o link explícito ou busca o artista no Spotify (prévias).
function musicUrl(track: SpotifyRow): string {
  if (track.url) return track.url
  return `https://open.spotify.com/search/${encodeURIComponent(track.title)}`
}
</script>

<template>
  <div class="space-y-16">
    <section
      v-for="category in categories"
      :id="`gosto-${category.id}`"
      :key="category.id"
      v-reveal
      class="interest-detail scroll-mt-24"
    >
      <!-- Cabeçalho da seção -->
      <div data-reveal-item class="mb-6 flex items-center gap-3">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <component :is="iconFor(category.icon)" :size="20" />
        </span>
        <div>
          <h3 class="text-2xl font-bold tracking-tight text-foreground">{{ category.label }}</h3>
          <p class="text-sm text-muted">{{ category.blurb }}</p>
        </div>
      </div>

      <!-- Layout: Música (estilo Spotify) -->
      <div v-if="category.layout === 'music'" data-reveal-item class="spotify">
        <a
          v-for="(track, i) in category.tracks"
          :key="track.title"
          :href="musicUrl(track)"
          target="_blank"
          rel="noopener noreferrer"
          class="spotify__row"
          :aria-label="`${t('interests.listen')}: ${track.title}`"
        >
          <span class="spotify__rank">{{ i + 1 }}</span>
          <span class="spotify__cover">
            <Music :size="18" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate font-semibold text-foreground">{{ track.title }}</p>
            <p class="truncate text-sm text-muted">{{ track.subtitle }}</p>
          </div>
          <span class="spotify__play">
            <Play :size="15" fill="currentColor" />
          </span>
        </a>
      </div>

      <!-- Layout: Mídia (filmes, séries, animes) -->
      <div v-else-if="category.layout === 'media'">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a
            v-for="item in category.media"
            :key="item.title"
            :href="trailerUrl(item, category)"
            target="_blank"
            rel="noopener noreferrer"
            data-reveal-item
            class="media-card"
            :class="{ 'media-card--fav': item.favorite }"
            :aria-label="`${t('interests.watchTrailer')}: ${item.title}`"
          >
            <div class="media-card__poster bg-gradient-to-br" :class="posterGradients[category.id] ?? 'from-primary/70 to-accent/70'">
              <component :is="iconFor(category.icon)" :size="30" class="text-white/90" />
              <span v-if="item.favorite" class="media-card__badge">
                <Star :size="12" fill="currentColor" />
              </span>
              <span class="media-card__play">
                <Play :size="18" fill="currentColor" />
                {{ t('interests.watchTrailer') }}
              </span>
            </div>
            <div class="media-card__body">
              <p class="font-semibold text-foreground">{{ item.title }}</p>
              <p v-if="item.note" class="mt-0.5 text-xs text-muted">{{ item.note }}</p>
            </div>
          </a>
        </div>
        <p v-if="category.mediaFooter" data-reveal-item class="mt-4 text-sm italic text-muted">
          {{ category.mediaFooter }}
        </p>
      </div>

      <!-- Layout: Jogos -->
      <div v-else-if="category.layout === 'games'" class="space-y-6">
        <div
          v-for="group in category.gameGroups"
          :key="group.label"
          data-reveal-item
        >
          <h4 class="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            {{ group.label }}
          </h4>
          <div class="flex flex-wrap gap-3">
            <span
              v-for="game in group.items"
              :key="game"
              class="game-chip"
            >
              <Gamepad2 :size="14" class="text-primary" />
              {{ game }}
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ===== Spotify-like ===== */
.spotify {
  max-width: 40rem;
  border-radius: 1.25rem;
  border: 1px solid var(--color-border);
  background: linear-gradient(
    180deg,
    color-mix(in oklch, var(--color-surface-elevated) 90%, transparent),
    var(--color-surface)
  );
  padding: 0.5rem;
  box-shadow: 0 18px 50px -30px rgba(0, 0, 0, 0.7);
}

.spotify__row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 0.9rem;
  border-radius: 0.85rem;
  transition: background-color 0.25s ease;
}

.spotify__row:hover {
  background: color-mix(in oklch, var(--color-primary) 8%, transparent);
}

.spotify__rank {
  width: 1.25rem;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--color-muted);
}

.spotify__cover {
  display: grid;
  place-items: center;
  height: 2.75rem;
  width: 2.75rem;
  flex-shrink: 0;
  border-radius: 0.6rem;
  background: linear-gradient(135deg, color-mix(in oklch, var(--color-primary) 45%, transparent), color-mix(in oklch, var(--color-accent) 45%, transparent));
  color: #fff;
}

.spotify__play {
  display: grid;
  place-items: center;
  height: 2.1rem;
  width: 2.1rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background: #1db954;
  color: #05100a;
  opacity: 0;
  transform: scale(0.8);
  transition:
    opacity 0.25s ease,
    transform 0.3s var(--ease-out-soft);
}

.spotify__row:hover .spotify__play {
  opacity: 1;
  transform: scale(1);
}

/* ===== Media cards ===== */
.media-card {
  display: block;
  overflow: hidden;
  border-radius: 1rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  transition:
    transform 0.35s var(--ease-out-soft),
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}

.media-card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in oklch, var(--color-primary) 30%, var(--color-border));
  box-shadow: 0 14px 34px -18px color-mix(in oklch, var(--color-primary) 40%, transparent);
}

.media-card--fav {
  border-color: color-mix(in oklch, var(--color-primary) 45%, var(--color-border));
}

.media-card__poster {
  position: relative;
  display: grid;
  place-items: center;
  height: 6.5rem;
}

/* Overlay "Ver trailer" ao passar o mouse */
.media-card__play {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #fff;
  background: color-mix(in oklch, #000 55%, transparent);
  opacity: 0;
  transition: opacity 0.3s var(--ease-out-soft);
}

.media-card:hover .media-card__play,
.media-card:focus-visible .media-card__play {
  opacity: 1;
}

.media-card:focus-visible {
  outline: none;
  border-color: color-mix(in oklch, var(--color-primary) 60%, var(--color-border));
  box-shadow: 0 0 0 2px color-mix(in oklch, var(--color-primary) 40%, transparent);
}

.media-card__badge {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
  display: grid;
  place-items: center;
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 9999px;
  background: var(--color-primary);
  color: var(--color-primary-foreground);
  box-shadow: 0 0 12px color-mix(in oklch, var(--color-primary) 60%, transparent);
}

.media-card__body {
  padding: 0.85rem 1rem 1rem;
}

/* ===== Games ===== */
.game-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-foreground);
  transition:
    transform 0.3s var(--ease-out-soft),
    border-color 0.3s ease;
}

.game-chip:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklch, var(--color-primary) 35%, var(--color-border));
}

@media (prefers-reduced-motion: reduce) {
  .media-card:hover,
  .game-chip:hover {
    transform: none;
  }
}
</style>
