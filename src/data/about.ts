export type AboutLocale = 'pt-BR' | 'en'

export interface HobbyItem {
  emoji: string
  title: string
  lines: string[]
  highlight?: string
  bullets?: string[]
}

export interface StatItem {
  key: string
  label: string
  value: string
  icon: string
}

export interface TechCategory {
  name: string
  items: string[]
}

export interface AboutContent {
  hero: {
    name: string
    age: string
    course: string
    tagline: string
  }
  intro: {
    title: string
    paragraphs: string[]
  }
  personality: {
    title: string
    paragraphs: string[]
    quote: string
  }
  outsideCode: {
    title: string
    subtitle: string
    hobbies: HobbyItem[]
  }
  timeline: {
    title: string
    subtitle: string
    steps: string[]
  }
  stats: {
    title: string
    items: StatItem[]
  }
  curiosities: {
    title: string
    items: { emoji: string; text: string }[]
  }
  values: {
    title: string
    subtitle: string
    items: string[]
  }
  tech: {
    title: string
    subtitle: string
    categories: TechCategory[]
  }
  goals: {
    title: string
    paragraphs: string[]
  }
}

const content: Record<AboutLocale, AboutContent> = {
  'pt-BR': {
    hero: {
      name: 'Leandro Gustavo dos Santos',
      age: '20 anos',
      course: 'Bacharelado em Sistemas de Informação',
      tagline: 'Curioso por natureza · criador por paixão',
    },
    intro: {
      title: 'Quem sou eu',
      paragraphs: [
        'Olá! Eu sou Leandro Gustavo dos Santos, tenho 20 anos e atualmente curso Bacharelado em Sistemas de Informação.',
        'Sempre fui uma pessoa extremamente curiosa. Desde pequeno gosto de entender como as coisas funcionam, seja tecnologia, ciência, física, química, conhecimentos gerais ou qualquer assunto que desperte minha atenção. Aprender algo novo sempre foi uma das coisas que mais me motiva.',
        'Hoje a programação é uma das minhas maiores paixões, principalmente porque me permite transformar ideias em projetos reais. Gosto de desenvolver interfaces bonitas, pensar na experiência do usuário e buscar aquele equilíbrio entre funcionalidade e design. Ainda assim, ela representa apenas uma parte de quem eu sou.',
        'Fora da tecnologia, gosto de desenhar, escrever, compor músicas, assistir séries, filmes e aproveitar momentos simples. Atualmente moro na praia, e uma das coisas que mais gosto é caminhar pela areia no fim da tarde ou correr sentindo o vento. Não sou muito fã de entrar na água, mas gosto da tranquilidade que o mar transmite.',
        'Também sou apaixonado por café. Na verdade... boa parte das minhas ideias começam depois de uma boa xícara.',
      ],
    },
    personality: {
      title: 'Minha personalidade',
      paragraphs: [
        'Me considero uma pessoa bastante séria quando conheço alguém pela primeira vez. Costumo observar mais do que falar e gosto de fazer as coisas com calma e atenção.',
        'Mas quem convive comigo por mais tempo conhece outro lado: gosto de fazer piadas, sou um pouco clichê às vezes e adoro criar um clima mais leve quando estou confortável com as pessoas.',
        'Tenho pouca paciência para coisas mal feitas. Gosto de capricho, organização e de entregar algo que realmente me dê orgulho. Prefiro gastar mais tempo construindo algo de qualidade do que terminar rápido apenas por terminar.',
        'Também acredito muito na persistência. Uma frase que sempre levo comigo influencia praticamente tudo o que faço:',
      ],
      quote:
        'Desistir não é uma opção. É apenas uma desculpa para pessoas fracas. Só você sabe quando deve parar... e se realmente deve parar.',
    },
    outsideCode: {
      title: 'Além do código',
      subtitle: 'Embora programação faça parte da minha rotina, ela está longe de ser meu único interesse',
      hobbies: [
        {
          emoji: '🎨',
          title: 'Criatividade',
          lines: ['Gosto de colocar ideias no papel e transformá-las em algo meu.'],
          bullets: ['Desenhar', 'Compor músicas', 'Criar projetos pessoais', 'Escrever ideias'],
        },
        {
          emoji: '💪',
          title: 'Academia',
          lines: [
            'Atualmente a academia virou um dos meus maiores hobbies.',
            'Mais do que estética, gosto da disciplina que ela ensina. Evoluir um pouco todos os dias também vale para a vida.',
          ],
        },
        {
          emoji: '☕',
          title: 'Café',
          lines: [
            'Sou completamente apaixonado por café.',
            'É praticamente meu combustível para estudar, trabalhar e colocar ideias em prática.',
          ],
        },
        {
          emoji: '🌅',
          title: 'Praia',
          lines: [
            'Morar perto do mar me fez criar um hábito que gosto muito: caminhar ou correr pela praia.',
            'É um dos momentos em que consigo organizar meus pensamentos e simplesmente aproveitar o silêncio.',
          ],
        },
        {
          emoji: '🎬',
          title: 'Filmes',
          lines: ['Meu gênero favorito é, sem dúvida, terror.'],
          highlight: '🩸 A Morte do Demônio (Evil Dead)',
          bullets: ['Premonição', 'Pânico', 'Jogos Mortais', 'Invocação do Mal'],
        },
        {
          emoji: '📺',
          title: 'Séries',
          lines: [
            'Sou completamente apaixonado por séries. Ultimamente também tenho assistido muitas de investigação e comédia. Confesso que já tive minha fase dos doramas também.',
          ],
          bullets: ['⚡ The Flash', '👑 Game of Thrones', '🧠 The Big Bang Theory'],
        },
        {
          emoji: '🌸',
          title: 'Animes',
          lines: ['Alguns dos que mais marcaram:'],
          highlight: '👑 Nanatsu no Taizai (Os Sete Pecados Capitais)',
          bullets: ['Dr. Stone', 'Demon Slayer', 'Jujutsu Kaisen', 'Bleach'],
        },
        {
          emoji: '🎵',
          title: 'Música',
          lines: ['Minha playlist muda bastante dependendo do momento. Os artistas que mais escuto são:'],
          bullets: ['🎤 Luan Santana', '🎙️ 7 Minutoz', '🎧 Akashi Cruz'],
        },
        {
          emoji: '🎮',
          title: 'Jogos',
          lines: [
            'Gosto bastante de jogos que contam boas histórias ou permitem explorar o mundo.',
            'Não sou muito fã de jogos competitivos tradicionais como futebol ou esportes em geral.',
            'Prefiro experiências que me façam mergulhar na história, explorar mapas, evoluir personagens ou simplesmente relaxar.',
          ],
        },
      ],
    },
    timeline: {
      title: 'Linha do tempo',
      subtitle: 'Uma jornada em constante evolução — sem pressa, mas sempre em movimento',
      steps: [
        'Primeiro contato com programação',
        'Aprendizado em HTML e CSS',
        'JavaScript',
        'Python',
        'Vue',
        'Projetos completos',
        'Sempre aprendendo...',
      ],
    },
    stats: {
      title: 'Em números e fatos',
      items: [
        { key: 'name', label: 'Nome', value: 'Leandro Gustavo dos Santos', icon: 'user' },
        { key: 'age', label: 'Idade', value: '20 anos', icon: 'calendar' },
        { key: 'location', label: 'Localização', value: 'Praia, Brasil', icon: 'map-pin' },
        { key: 'course', label: 'Curso', value: 'Sistemas de Informação', icon: 'graduation-cap' },
        { key: 'area', label: 'Área favorita', value: 'Front-end', icon: 'layout' },
        { key: 'tech', label: 'Tecnologias favoritas', value: 'Vue · JavaScript · CSS', icon: 'sparkles' },
        { key: 'language', label: 'Idioma', value: 'Português · Inglês (em evolução)', icon: 'languages' },
        { key: 'status', label: 'Status', value: 'Aberto a aprender e colaborar', icon: 'circle-dot' },
      ],
    },
    curiosities: {
      title: 'Curiosidades',
      items: [
        { emoji: '☕', text: 'Não funciono direito sem café.' },
        { emoji: '🏖️', text: 'Adoro caminhar na praia.' },
        { emoji: '💪', text: 'Academia virou parte da minha rotina.' },
        { emoji: '🎨', text: 'Gosto de desenhar.' },
        { emoji: '🎼', text: 'Também gosto de compor músicas.' },
        { emoji: '📚', text: 'Tenho curiosidade praticamente por qualquer assunto.' },
        { emoji: '🧠', text: 'Física e química sempre chamaram minha atenção.' },
        { emoji: '👀', text: 'Sou bastante observador.' },
        { emoji: '😂', text: 'Quem me conhece sabe que meu lado engraçado aparece com o tempo.' },
        { emoji: '😅', text: 'Tenho pouca paciência para coisas mal feitas.' },
        { emoji: '✨', text: 'Gosto de qualidade acima de quantidade.' },
      ],
    },
    values: {
      title: 'Valores',
      subtitle: 'O que considero importante em tudo que faço',
      items: [
        'Aprendizado contínuo',
        'Disciplina',
        'Criatividade',
        'Qualidade',
        'Organização',
        'Persistência',
        'Resolução de problemas',
      ],
    },
    tech: {
      title: 'Tecnologias',
      subtitle: 'Ferramentas e linguagens que uso no dia a dia',
      categories: [
        { name: 'Frontend', items: ['Vue', 'JavaScript', 'HTML', 'CSS'] },
        { name: 'Backend', items: ['Python', 'Django'] },
        { name: 'Banco de Dados', items: ['MySQL'] },
        { name: 'Ferramentas', items: ['Git', 'GitHub', 'VS Code', 'Linux'] },
      ],
    },
    goals: {
      title: 'Objetivos',
      paragraphs: [
        'Meu maior objetivo nunca foi apenas ser um bom desenvolvedor. Quero construir uma vida tranquila, ter liberdade para fazer o que gosto e nunca ser refém do meu passado.',
        'Também tenho sonhos que vão muito além da tecnologia. Quero viajar, conhecer novos lugares, viver experiências diferentes e, um dia, escrever meu próprio livro.',
        'Mais do que conquistar bens materiais, quero olhar para trás e sentir orgulho da pessoa que me tornei e do caminho que escolhi seguir.',
      ],
    },
  },

  en: {
    hero: {
      name: 'Leandro Gustavo dos Santos',
      age: '20 years old',
      course: "Bachelor's in Information Systems",
      tagline: 'Curious by nature · creator by passion',
    },
    intro: {
      title: 'Who I am',
      paragraphs: [
        "Hi! I'm Leandro Gustavo dos Santos, I'm 20 and currently studying for a Bachelor's in Information Systems.",
        "I've always been an extremely curious person. Since I was little I've enjoyed understanding how things work — whether technology, science, physics, chemistry, general knowledge or anything that catches my attention. Learning something new has always been one of the things that motivates me most.",
        'Today programming is one of my greatest passions, mainly because it lets me turn ideas into real projects. I like building beautiful interfaces, thinking about user experience and finding that balance between functionality and design. Still, it is only one part of who I am.',
        'Outside technology, I like drawing, writing, composing music, watching series and movies, and enjoying simple moments. I currently live by the beach, and one of the things I love most is walking on the sand at sunset or running feeling the wind. I am not a big fan of going into the water, but I love the calm the sea brings.',
        "I'm also passionate about coffee. Honestly... a lot of my ideas start after a good cup.",
      ],
    },
    personality: {
      title: 'My personality',
      paragraphs: [
        'I consider myself quite serious when I meet someone for the first time. I tend to observe more than I speak and I like doing things calmly and with attention.',
        'But people who spend more time with me get to know another side: I like making jokes, I can be a bit cliché sometimes and I love creating a lighter mood when I feel comfortable around people.',
        "I have little patience for poorly done things. I like care, organization and delivering something I'm truly proud of. I'd rather spend more time building something of quality than finish quickly just to finish.",
        'I also believe strongly in persistence. A phrase I always carry with me influences practically everything I do:',
      ],
      quote:
        "Giving up is not an option. It's just an excuse for weak people. Only you know when you should stop... and if you really should.",
    },
    outsideCode: {
      title: 'Beyond the code',
      subtitle: 'Although programming is part of my routine, it is far from my only interest',
      hobbies: [
        {
          emoji: '🎨',
          title: 'Creativity',
          lines: ['I like putting ideas on paper and turning them into something of my own.'],
          bullets: ['Drawing', 'Composing music', 'Personal projects', 'Writing ideas down'],
        },
        {
          emoji: '💪',
          title: 'Gym',
          lines: [
            'The gym has become one of my biggest hobbies.',
            'More than aesthetics, I like the discipline it teaches. Improving a little every day applies to life too.',
          ],
        },
        {
          emoji: '☕',
          title: 'Coffee',
          lines: [
            "I'm completely passionate about coffee.",
            "It's practically my fuel for studying, working and putting ideas into practice.",
          ],
        },
        {
          emoji: '🌅',
          title: 'The beach',
          lines: [
            'Living near the sea made me build a habit I really enjoy: walking or running on the beach.',
            "It's one of those moments when I can organize my thoughts and simply enjoy the silence.",
          ],
        },
        {
          emoji: '🎬',
          title: 'Movies',
          lines: ['My favorite genre is, without a doubt, horror.'],
          highlight: '🩸 Evil Dead',
          bullets: ['Final Destination', 'Scream', 'Saw', 'The Conjuring'],
        },
        {
          emoji: '📺',
          title: 'Series',
          lines: [
            "I'm completely passionate about series. Lately I've been watching a lot of investigation and comedy shows. I'll admit I had my K-drama phase too.",
          ],
          bullets: ['⚡ The Flash', '👑 Game of Thrones', '🧠 The Big Bang Theory'],
        },
        {
          emoji: '🌸',
          title: 'Anime',
          lines: ['Some that left a mark on me:'],
          highlight: '👑 The Seven Deadly Sins',
          bullets: ['Dr. Stone', 'Demon Slayer', 'Jujutsu Kaisen', 'Bleach'],
        },
        {
          emoji: '🎵',
          title: 'Music',
          lines: ['My playlist changes a lot depending on the moment. The artists I listen to most are:'],
          bullets: ['🎤 Luan Santana', '🎙️ 7 Minutoz', '🎧 Akashi Cruz'],
        },
        {
          emoji: '🎮',
          title: 'Games',
          lines: [
            'I really enjoy games that tell good stories or let you explore the world.',
            "I'm not a big fan of traditional competitive games like soccer or sports in general.",
            'I prefer experiences that immerse me in the story, let me explore maps, grow characters or simply relax.',
          ],
        },
      ],
    },
    timeline: {
      title: 'Timeline',
      subtitle: 'A journey in constant evolution — no rush, but always moving',
      steps: [
        'First contact with programming',
        'Learning HTML and CSS',
        'JavaScript',
        'Python',
        'Vue',
        'Complete projects',
        'Always learning...',
      ],
    },
    stats: {
      title: 'At a glance',
      items: [
        { key: 'name', label: 'Name', value: 'Leandro Gustavo dos Santos', icon: 'user' },
        { key: 'age', label: 'Age', value: '20 years old', icon: 'calendar' },
        { key: 'location', label: 'Location', value: 'Beach town, Brazil', icon: 'map-pin' },
        { key: 'course', label: 'Degree', value: 'Information Systems', icon: 'graduation-cap' },
        { key: 'area', label: 'Favorite area', value: 'Front-end', icon: 'layout' },
        { key: 'tech', label: 'Favorite tech', value: 'Vue · JavaScript · CSS', icon: 'sparkles' },
        { key: 'language', label: 'Languages', value: 'Portuguese · English (improving)', icon: 'languages' },
        { key: 'status', label: 'Status', value: 'Open to learn and collaborate', icon: 'circle-dot' },
      ],
    },
    curiosities: {
      title: 'Fun facts',
      items: [
        { emoji: '☕', text: "I don't function properly without coffee." },
        { emoji: '🏖️', text: 'I love walking on the beach.' },
        { emoji: '💪', text: 'The gym became part of my routine.' },
        { emoji: '🎨', text: 'I like drawing.' },
        { emoji: '🎼', text: 'I also enjoy composing music.' },
        { emoji: '📚', text: "I'm curious about practically any subject." },
        { emoji: '🧠', text: 'Physics and chemistry always caught my attention.' },
        { emoji: '👀', text: "I'm quite observant." },
        { emoji: '😂', text: 'People who know me know my funny side shows up over time.' },
        { emoji: '😅', text: 'I have little patience for poorly done things.' },
        { emoji: '✨', text: 'I prefer quality over quantity.' },
      ],
    },
    values: {
      title: 'Values',
      subtitle: 'What I consider important in everything I do',
      items: [
        'Continuous learning',
        'Discipline',
        'Creativity',
        'Quality',
        'Organization',
        'Persistence',
        'Problem solving',
      ],
    },
    tech: {
      title: 'Technologies',
      subtitle: 'Tools and languages I use day to day',
      categories: [
        { name: 'Frontend', items: ['Vue', 'JavaScript', 'HTML', 'CSS'] },
        { name: 'Backend', items: ['Python', 'Django'] },
        { name: 'Database', items: ['MySQL'] },
        { name: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Linux'] },
      ],
    },
    goals: {
      title: 'Goals',
      paragraphs: [
        'My biggest goal was never just to be a good developer. I want to build a peaceful life, have the freedom to do what I love and never be a prisoner of my past.',
        'I also have dreams that go far beyond technology. I want to travel, discover new places, live different experiences and, one day, write my own book.',
        'More than acquiring material things, I want to look back and feel proud of the person I became and the path I chose to follow.',
      ],
    },
  },
}

export function getAbout(locale: string): AboutContent {
  return content[locale === 'en' ? 'en' : 'pt-BR']
}
