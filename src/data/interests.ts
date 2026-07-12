export type InterestsLocale = 'pt-BR' | 'en'

export interface SpotifyRow {
  title: string
  subtitle: string
  /** Link explícito (ex.: artista/faixa no Spotify). Se vazio, usa busca automática. */
  url?: string
}

export interface MediaItem {
  title: string
  note?: string
  favorite?: boolean
  /** Link explícito do trailer ou onde assistir. Se vazio, abre busca de trailer no YouTube. */
  url?: string
}

export interface GameGroup {
  label: string
  items: string[]
}

export type InterestLayout = 'music' | 'media' | 'games'

export interface Interest {
  id: string
  label: string
  icon: string
  blurb: string
  teasers: string[]
  layout: InterestLayout
  tracks?: SpotifyRow[]
  media?: MediaItem[]
  mediaFooter?: string
  gameGroups?: GameGroup[]
}

const data: Record<InterestsLocale, Interest[]> = {
  'pt-BR': [
    {
      id: 'music',
      label: 'Música',
      icon: 'music',
      blurb: 'Sempre tem uma playlist aberta por aqui.',
      teasers: ['Luan Santana', '7 Minutoz', 'Akashi Cruz'],
      layout: 'music',
      tracks: [
        { title: 'Luan Santana', subtitle: 'Sertanejo · no repeat' },
        { title: '7 Minutoz', subtitle: 'Rap · energia pra codar' },
        { title: 'Akashi Cruz', subtitle: 'Pra relaxar e pensar' },
      ],
    },
    {
      id: 'movies',
      label: 'Filmes',
      icon: 'film',
      blurb: 'Meu gênero favorito é, sem dúvida, terror.',
      teasers: ['Terror', 'Evil Dead', 'Saw'],
      layout: 'media',
      media: [
        { title: 'A Morte do Demônio', note: 'Evil Dead · favorito absoluto', favorite: true },
        { title: 'Premonição' },
        { title: 'Pânico' },
        { title: 'Jogos Mortais' },
        { title: 'Invocação do Mal' },
      ],
    },
    {
      id: 'series',
      label: 'Séries',
      icon: 'tv',
      blurb: 'As que mais marcaram minha vida — e uma fase de doramas confessada.',
      teasers: ['The Flash', 'Game of Thrones', 'The Big Bang Theory'],
      layout: 'media',
      media: [
        { title: 'The Flash', note: '⚡ super-herói', favorite: true },
        { title: 'Game of Thrones', note: '👑 épico' },
        { title: 'The Big Bang Theory', note: '🧠 comédia' },
      ],
      mediaFooter: 'Ultimamente também tenho maratonado investigação e comédia.',
    },
    {
      id: 'anime',
      label: 'Animes',
      icon: 'sparkles',
      blurb: 'Do épico ao caótico, sempre tem um anime rolando.',
      teasers: ['Nanatsu no Taizai', 'Demon Slayer', 'Jujutsu Kaisen'],
      layout: 'media',
      media: [
        { title: 'Nanatsu no Taizai', note: '👑 Os Sete Pecados Capitais · favorito', favorite: true },
        { title: 'Dr. Stone' },
        { title: 'Demon Slayer' },
        { title: 'Jujutsu Kaisen' },
        { title: 'Bleach' },
      ],
    },
    {
      id: 'games',
      label: 'Jogos',
      icon: 'gamepad-2',
      blurb: 'Prefiro boas histórias e exploração a jogos competitivos.',
      teasers: ['Pokémon', 'Minecraft', 'Exploração'],
      layout: 'games',
      gameGroups: [
        { label: 'O que mais jogo', items: ['Pokémon', 'Minecraft'] },
        {
          label: 'O que me prende',
          items: ['Sobrevivência', 'Exploração de mundo', 'Boas histórias', 'Evoluir personagens'],
        },
      ],
    },
  ],

  en: [
    {
      id: 'music',
      label: 'Music',
      icon: 'music',
      blurb: 'There is always a playlist open around here.',
      teasers: ['Luan Santana', '7 Minutoz', 'Akashi Cruz'],
      layout: 'music',
      tracks: [
        { title: 'Luan Santana', subtitle: 'Country · on repeat' },
        { title: '7 Minutoz', subtitle: 'Rap · coding energy' },
        { title: 'Akashi Cruz', subtitle: 'To relax and think' },
      ],
    },
    {
      id: 'movies',
      label: 'Movies',
      icon: 'film',
      blurb: 'My favorite genre is, without a doubt, horror.',
      teasers: ['Horror', 'Evil Dead', 'Saw'],
      layout: 'media',
      media: [
        { title: 'Evil Dead', note: 'Absolute favorite', favorite: true },
        { title: 'Final Destination' },
        { title: 'Scream' },
        { title: 'Saw' },
        { title: 'The Conjuring' },
      ],
    },
    {
      id: 'series',
      label: 'Series',
      icon: 'tv',
      blurb: 'The ones that left a mark — plus a confessed K-drama phase.',
      teasers: ['The Flash', 'Game of Thrones', 'The Big Bang Theory'],
      layout: 'media',
      media: [
        { title: 'The Flash', note: '⚡ superhero', favorite: true },
        { title: 'Game of Thrones', note: '👑 epic' },
        { title: 'The Big Bang Theory', note: '🧠 comedy' },
      ],
      mediaFooter: 'Lately I have also been binging investigation and comedy shows.',
    },
    {
      id: 'anime',
      label: 'Anime',
      icon: 'sparkles',
      blurb: 'From epic to chaotic, there is always an anime playing.',
      teasers: ['The Seven Deadly Sins', 'Demon Slayer', 'Jujutsu Kaisen'],
      layout: 'media',
      media: [
        { title: 'The Seven Deadly Sins', note: '👑 Nanatsu no Taizai · favorite', favorite: true },
        { title: 'Dr. Stone' },
        { title: 'Demon Slayer' },
        { title: 'Jujutsu Kaisen' },
        { title: 'Bleach' },
      ],
    },
    {
      id: 'games',
      label: 'Games',
      icon: 'gamepad-2',
      blurb: 'I prefer good stories and exploration over competitive games.',
      teasers: ['Pokémon', 'Minecraft', 'Exploration'],
      layout: 'games',
      gameGroups: [
        { label: 'What I play most', items: ['Pokémon', 'Minecraft'] },
        {
          label: 'What hooks me',
          items: ['Survival', 'World exploration', 'Good stories', 'Character progression'],
        },
      ],
    },
  ],
}

export function getInterests(locale: string): Interest[] {
  return data[locale === 'en' ? 'en' : 'pt-BR']
}
