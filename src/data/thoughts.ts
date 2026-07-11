export type Realm = 'overworld' | 'nether' | 'the-end'

export interface Thought {
  id: string
  title: string
  body: string
  tag: string
  realm: Realm
}

export const thoughts: Thought[] = [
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
]

export function thoughtsByRealm(realm: Realm): Thought[] {
  return thoughts.filter((t) => t.realm === realm)
}
