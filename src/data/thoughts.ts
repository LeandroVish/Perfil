import { i18n } from '@/i18n'

export type Realm = 'overworld' | 'nether' | 'the-end'

export interface Thought {
  id: string
  title: string
  body: string
  tag: string
  realm: Realm
}

type Locale = 'pt-BR' | 'en'

const data: Record<Locale, Thought[]> = {
  'pt-BR': [
    {
      id: 'ow-1',
      realm: 'overworld',
      tag: 'ideia',
      title: 'Construir sempre',
      body: 'Assim como no Minecraft, todo grande projeto começa com um único bloco. O importante é começar, mesmo que a primeira casa seja de terra.',
    },
    {
      id: 'ow-2',
      realm: 'overworld',
      tag: 'reflexão',
      title: 'Explorar o desconhecido',
      body: 'Aprender uma tecnologia nova é como abrir o mapa em uma direção que você nunca foi. Assustador no começo, viciante depois.',
    },
    {
      id: 'ow-3',
      realm: 'overworld',
      tag: 'aleatório',
      title: 'Café e código',
      body: 'Existe algo mágico em resolver um bug difícil às 2 da manhã. Não recomendo, mas a sensação é indescritível.',
    },
    {
      id: 'ow-4',
      realm: 'overworld',
      tag: 'ideia',
      title: 'Documentar é cuidar',
      body: 'Escrever um bom README é como colocar tochas na caverna: o próximo a passar por ali (às vezes você mesmo) vai agradecer.',
    },
    {
      id: 'nether-1',
      realm: 'nether',
      tag: 'caos',
      title: 'Deploy na sexta-feira',
      body: 'Corajoso ou insano? No Nether, a linha entre os dois é tão fina quanto uma ponte sobre lava.',
    },
    {
      id: 'nether-2',
      realm: 'nether',
      tag: 'pressão',
      title: 'Prazos apertados',
      body: 'Quando tudo pega fogo ao mesmo tempo, respirar fundo é a poção de resistência ao fogo que ninguém te dá.',
    },
    {
      id: 'nether-3',
      realm: 'nether',
      tag: 'aprendizado',
      title: 'Errar rápido',
      body: 'Cada erro em produção é um Ghast te acertando. Dói, mas você aprende a desviar do próximo tiro.',
    },
    {
      id: 'end-1',
      realm: 'the-end',
      tag: 'filosofia',
      title: 'O que vem depois?',
      body: 'Todo projeto tem um "dragão final". Quando você o derrota, percebe que a jornada valia mais que o troféu.',
    },
    {
      id: 'end-2',
      realm: 'the-end',
      tag: 'vazio',
      title: 'Silêncio produtivo',
      body: 'No vazio do The End não há distração. Às vezes é exatamente desse silêncio que as melhores ideias surgem.',
    },
    {
      id: 'end-3',
      realm: 'the-end',
      tag: 'futuro',
      title: 'Novos começos',
      body: 'Os créditos sobem, mas o mundo continua. Todo fim é só a porta de entrada para o próximo mundo.',
    },
    {
      id: 'ow-5',
      realm: 'overworld',
      tag: 'foco',
      title: 'Um túnel por vez',
      body: 'Minerar fundo demais sem escorar o teto é pedir pra ser soterrado. Foque em um túnel de cada vez.',
    },
    {
      id: 'ow-6',
      realm: 'overworld',
      tag: 'hábito',
      title: 'Pequenos commits',
      body: 'Assim como cuidar de uma fazenda, commits pequenos e constantes rendem mais que um esforço gigante de última hora.',
    },
    {
      id: 'ow-7',
      realm: 'overworld',
      tag: 'curiosidade',
      title: 'Ler o código dos outros',
      body: 'Visitar a vila de um NPC ensina truques novos. Ler código alheio é a forma mais rápida de aprender padrões.',
    },
    {
      id: 'ow-8',
      realm: 'overworld',
      tag: 'paciência',
      title: 'Nem tudo é diamante',
      body: 'Você cava horas e só acha pedra e carvão. Faz parte: o diamante aparece justamente quando você quase desistiu.',
    },
    {
      id: 'nether-4',
      realm: 'nether',
      tag: 'foco',
      title: 'Não olhe pra lava',
      body: 'Bug em produção assusta, mas paralisar olhando o incêndio só piora. Aja com calma, um bloco por vez.',
    },
    {
      id: 'nether-5',
      realm: 'nether',
      tag: 'sorte',
      title: 'Pérolas e chances',
      body: 'Às vezes o deploy dá certo por pura sorte, como achar uma fortress de primeira. Não confie só na sorte: teste.',
    },
    {
      id: 'nether-6',
      realm: 'nether',
      tag: 'resiliência',
      title: 'Renascer no respawn',
      body: 'Perder o progresso dói como cair na lava com o inventário cheio. Respire, respawne e reconstrua melhor.',
    },
    {
      id: 'end-4',
      realm: 'the-end',
      tag: 'gratidão',
      title: 'Olhar pra trás',
      body: 'Antes de pular no portal de saída, vale olhar tudo que você construiu ao longo da jornada.',
    },
    {
      id: 'end-5',
      realm: 'the-end',
      tag: 'simplicidade',
      title: 'Menos é mais',
      body: 'No vazio, cada bloco colocado importa. No código, cada linha a menos é uma linha a menos pra manter.',
    },
    {
      id: 'end-6',
      realm: 'the-end',
      tag: 'coragem',
      title: 'Encarar o dragão',
      body: 'Todo desafio grande parece impossível de longe. De perto, é só um padrão que você aprende a prever.',
    },
  ],

  en: [
    {
      id: 'ow-1',
      realm: 'overworld',
      tag: 'idea',
      title: 'Always be building',
      body: 'Just like in Minecraft, every big project starts with a single block. What matters is starting, even if the first house is made of dirt.',
    },
    {
      id: 'ow-2',
      realm: 'overworld',
      tag: 'reflection',
      title: 'Explore the unknown',
      body: 'Learning a new technology is like opening the map toward a direction you have never been. Scary at first, addictive later.',
    },
    {
      id: 'ow-3',
      realm: 'overworld',
      tag: 'random',
      title: 'Coffee and code',
      body: 'There is something magical about solving a hard bug at 2 a.m. I do not recommend it, but the feeling is indescribable.',
    },
    {
      id: 'ow-4',
      realm: 'overworld',
      tag: 'idea',
      title: 'Documenting is caring',
      body: 'Writing a good README is like placing torches in the cave: whoever passes through next (sometimes yourself) will thank you.',
    },
    {
      id: 'nether-1',
      realm: 'nether',
      tag: 'chaos',
      title: 'Friday deploy',
      body: 'Brave or insane? In the Nether, the line between the two is as thin as a bridge over lava.',
    },
    {
      id: 'nether-2',
      realm: 'nether',
      tag: 'pressure',
      title: 'Tight deadlines',
      body: 'When everything catches fire at once, taking a deep breath is the fire resistance potion nobody hands you.',
    },
    {
      id: 'nether-3',
      realm: 'nether',
      tag: 'learning',
      title: 'Fail fast',
      body: 'Every production bug is a Ghast hitting you. It hurts, but you learn to dodge the next shot.',
    },
    {
      id: 'end-1',
      realm: 'the-end',
      tag: 'philosophy',
      title: 'What comes next?',
      body: 'Every project has a "final dragon". When you defeat it, you realize the journey was worth more than the trophy.',
    },
    {
      id: 'end-2',
      realm: 'the-end',
      tag: 'void',
      title: 'Productive silence',
      body: 'In the void of The End there is no distraction. Sometimes it is exactly from that silence that the best ideas emerge.',
    },
    {
      id: 'end-3',
      realm: 'the-end',
      tag: 'future',
      title: 'New beginnings',
      body: 'The credits roll, but the world goes on. Every ending is just the doorway to the next world.',
    },
    {
      id: 'ow-5',
      realm: 'overworld',
      tag: 'focus',
      title: 'One tunnel at a time',
      body: 'Digging too deep without shoring up the ceiling is asking to be buried. Focus on one tunnel at a time.',
    },
    {
      id: 'ow-6',
      realm: 'overworld',
      tag: 'habit',
      title: 'Small commits',
      body: 'Like tending a farm, small and steady commits pay off more than one huge last-minute effort.',
    },
    {
      id: 'ow-7',
      realm: 'overworld',
      tag: 'curiosity',
      title: "Reading others' code",
      body: "Visiting an NPC village teaches new tricks. Reading someone else's code is the fastest way to learn patterns.",
    },
    {
      id: 'ow-8',
      realm: 'overworld',
      tag: 'patience',
      title: 'Not everything is diamond',
      body: 'You dig for hours and only find stone and coal. It is part of it: the diamond shows up right when you almost gave up.',
    },
    {
      id: 'nether-4',
      realm: 'nether',
      tag: 'focus',
      title: "Don't look at the lava",
      body: 'A production bug is scary, but freezing while staring at the fire only makes it worse. Act calmly, one block at a time.',
    },
    {
      id: 'nether-5',
      realm: 'nether',
      tag: 'luck',
      title: 'Pearls and chances',
      body: "Sometimes a deploy works out of pure luck, like finding a fortress on the first try. Don't rely on luck alone: test.",
    },
    {
      id: 'nether-6',
      realm: 'nether',
      tag: 'resilience',
      title: 'Rise at respawn',
      body: 'Losing progress hurts like falling into lava with a full inventory. Breathe, respawn and rebuild better.',
    },
    {
      id: 'end-4',
      realm: 'the-end',
      tag: 'gratitude',
      title: 'Looking back',
      body: 'Before jumping into the exit portal, it is worth looking at everything you built along the journey.',
    },
    {
      id: 'end-5',
      realm: 'the-end',
      tag: 'simplicity',
      title: 'Less is more',
      body: 'In the void, every block placed matters. In code, every line removed is one less line to maintain.',
    },
    {
      id: 'end-6',
      realm: 'the-end',
      tag: 'courage',
      title: 'Facing the dragon',
      body: "Every big challenge looks impossible from afar. Up close, it's just a pattern you learn to predict.",
    },
  ],
}

function currentLocale(): Locale {
  const value = i18n.global.locale.value
  return value === 'en' ? 'en' : 'pt-BR'
}

export function thoughtsByRealm(realm: Realm): Thought[] {
  return data[currentLocale()].filter((t) => t.realm === realm)
}
