export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  origin: string;
  producer: string;
  story: string;
  characteristics: string[];
  style: string;
  flavorNotes: string[];
  pairing: string[];
  badge?: string;
  isFeatured?: boolean;
};

export type Story = {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  content: string;
};

export const categories: Category[] = [
  {
    id: "cervejas",
    name: "Cervejas",
    slug: "cervejas",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
    description: "Rótulos com identidade, corpo e história."
  },
  {
    id: "vinhos",
    name: "Vinhos",
    slug: "vinhos",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80",
    description: "Da mesa ao momento especial, com personalidade."
  },
  {
    id: "cachacas",
    name: "Cachaças",
    slug: "cachacas",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    description: "Produções autênticas e profundas, com alma."
  },
  {
    id: "outras",
    name: "Outras bebidas",
    slug: "outras-bebidas",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    description: "Além do óbvio, descobertas para estreitar paladares."
  },
  {
    id: "novidades",
    name: "Novidades",
    slug: "novidades",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80",
    description: "Rótulos frescos e cheios de presença."
  },
  {
    id: "presentes",
    name: "Para presentear",
    slug: "para-presentear",
    image:
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80",
    description: "Uma dica certeira para surpreender." 
  }
];

export const products: Product[] = [
  {
    id: "prod-1",
    slug: "duna-lager",
    name: "Duna Lager",
    category: "Cervejas",
    price: 34.9,
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523567830207-96731773ccc7?auto=format&fit=crop&w=1000&q=80"
    ],
    shortDescription: "Lager leve, refrescante e com final limpo.",
    description:
      "Uma lager moderna que equilibra corpo, frescor e uma sensação de final seco que convida à próxima taça.",
    origin: "São Paulo, Brasil",
    producer: "Cervejaria Duna",
    story:
      "A Duna nasceu em um quintal de bairro, em encontros entre amigos e amadores de boa cerveja. O nome remete às sand dunes, com sua paisagem em movimento e a busca por sabores de personalidade. Hoje, a cervejaria produz lotes pequenos, somando equilíbrio e identidade a cada fermentação.",
    characteristics: ["Lager", "Fresca", "Cítrica", "Embalada em lata"] ,
    style: "Lager moderna",
    flavorNotes: ["lima", "malte suave", "mandioca", "final seco"],
    pairing: ["frutos do mar", "petiscos leves", "saladas frescas"],
    badge: "Curadoria",
    isFeatured: true
  },
  {
    id: "prod-2",
    slug: "vale-serra-vinho",
    name: "Vale da Serra Tinto",
    category: "Vinhos",
    price: 92,
    stock: 9,
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=1000&q=80"
    ],
    shortDescription: "Vinho tinto intenso e cheio de charme gastronômico.",
    description:
      "Um rótulo que oferece estrutura por meio de taninos finos, aroma de frutas maduras e um acabamento elegante.",
    origin: "Serra Gaúcha, Brasil",
    producer: "Vinícola Vale da Serra",
    story:
      "A vinícola começou como um sonho familiar entre a família Costa e os solos rochosos da Serra. Com foco em minimalismo, a produção valoriza a expressão da uva e a autenticidade do terroir. Cada lote é pensado para acompanhar conversas, festas simples e momentos longos à mesa.",
    characteristics: ["Cabernet Sauvignon", "Taninos sedosos", "Frutas maduras", "Aromático"],
    style: "Tinto de média estrutura",
    flavorNotes: ["cereja", "violeta", "pimenta preta", "seda"],
    pairing: ["carnes grelhadas", "queijos curados", "massas de molho encorpado"],
    badge: "Seleção",
    isFeatured: true
  },
  {
    id: "prod-3",
    slug: "mandioca-clara",
    name: "Mandioca Clara",
    category: "Cachaças",
    price: 69,
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1000&q=80"
    ],
    shortDescription: "Cachaça de baixa acidez e sabor límpido e elegante.",
    description:
      "Mais do que uma bebida de casa, é um rótulo pensado para ser degustado em sua pureza e em combinações modernas.",
    origin: "Minas Gerais, Brasil",
    producer: "Destilaria Mandioca",
    story:
      "A família de pequenos produtores que deu origem à Mandioca Clara não se vê como indústria, mas como guardiã de um processo lento. A cana é cultivada com respeito ao solo e a fermentação sem pressa é a base do sabor. O resultado é uma cachaça que parece falar com o tempo e com a rua.",
    characteristics: ["Agrícola", "Límpida", "Definida", "Frutada"],
    style: "Cachaça artesanal",
    flavorNotes: ["banana verde", "cana", "anis", "mandioca"],
    pairing: ["petiscos de feira", "queijo coalho", "cozinha mineira"],
    badge: "Artesanal",
    isFeatured: true
  },
  {
    id: "prod-4",
    slug: "taverna-blanc",
    name: "Taverna Blanc",
    category: "Outras bebidas",
    price: 58,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1000&q=80"
    ],
    shortDescription: "Uma bebida de mesa para encontros e celebrações.",
    description:
      "Com presença de frutas e o toque herbáceo que faz pensar em uma refeição longa e bem compartilhada.",
    origin: "Caxias do Sul, Brasil",
    producer: "Cavaleria de Taverna",
    story:
      "A Taverna foi criada para transformar o ato de abrir uma garrafa em um encontro. A equipe busca rótulos que favoreçam conversas mais lentas, mesas mais cheias e momentos sem pressa. O branco tem a ternura de um aperitivo que não quer competir com a comida, apenas acompanhar.",
    characteristics: ["Branco", "Cítrico", "Mineral", "Encorpado"],
    style: "Branco para harmonizar",
    flavorNotes: ["maçã verde", "flor de laranjeira", "hortelã", "mineral"],
    pairing: ["petiscos frios", "mariscos", "frutos secos"],
    badge: "Popular",
    isFeatured: false
  },
  {
    id: "prod-5",
    slug: "canto-ipa",
    name: "Canto Ipa",
    category: "Cervejas",
    price: 41.5,
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523567830207-96731773ccc7?auto=format&fit=crop&w=1000&q=80"
    ],
    shortDescription: "IPA com lúpulo marcante e leve amargor de final elegante.",
    description:
      "Uma cerveja para quem gosta de aroma intenso, amargor com textura e um fechamento de boa presença.",
    origin: "Belo Horizonte, Brasil",
    producer: "Cervejaria Canto",
    story:
      "A Canto começou nas noites de degustação de um grupo que queria trabalhar com ingredientes honestos e padrões de qualidade. A IPA foi uma aposta desde o início: boa quantidade de lúpulo, cerveja sempre fresca e estratégia de produção em pequenas escalas. Como a escolha de um bom menu, nasceu para ser compartilhada.",
    characteristics: ["IPA", "Amargor elegante", "Aromática", "Complexa"],
    style: "IPA brasileira",
    flavorNotes: ["citros", "resina", "lúpulo floral", "final amargo"],
    pairing: ["hambúrguer artesanal", "frango assado", "queijos fortes"],
    badge: "Quente",
    isFeatured: true
  },
  {
    id: "prod-6",
    slug: "botafogo-red",
    name: "Botafogo Red",
    category: "Outras bebidas",
    price: 74,
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
    ],
    shortDescription: "Proposta rústica e extremamente agradável à mesa.",
    description:
      "Uma bebida que combina sabor frutado, tostado leve e personalidade marcante no paladar.",
    origin: "Rio de Janeiro, Brasil",
    producer: "Botafogo Rótulos",
    story:
      "O projeto Botafogo nasceu em torno da ideia de fazer da bebida um convite à conversa. A linha Red reúne produções com ares de casa de família, salões, mesas lotadas e um senso de acolhimento que só o Brasil sabe oferecer. O rótulo é uma festa de sabor que parece ter sido pensado para o fim da tarde.",
    characteristics: ["Frutada", "Completa", "Aequilibrada", "Árabe"],
    style: "Rótulo de mesa",
    flavorNotes: ["morango", "cassis", "madeira", "final tostado"],
    pairing: ["churrasco", "queijos suaves", "salgados de festa"],
    badge: "Festa",
    isFeatured: false
  }
];

export const stories: Story[] = [
  {
    id: "story-1",
    slug: "historia-da-cervejaria-duna",
    title: "História de uma cervejaria que começou em um quintal",
    category: "Cervejas",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Como uma ideia entre amigos virou uma das cervejarias mais queridas da cidade.",
    content:
      "A Cervejaria Duna nasceu a partir de encontros em quintais e de um desejo simples: produzir cervejas que trouxessem verdade, frescor e conversa. Hoje, a marca busca ser uma extensão do que entende por bom rótulo: feito devagar, com o que o mercado passa a conhecer mais de perto."
  },
  {
    id: "story-2",
    slug: "origem-da-cachaca-mandioca",
    title: "A origem de uma cachaça que respeita o tempo",
    category: "Cachaças",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Um processo lento e honesto, feito em pequenas produções e em moagem de qualidade.",
    content:
      "Na Mandioca, tudo começa na cana, no cultivo do solo e no cuidado da fermentação. O processo é feito em lotes pequenos para reduzir desperdício, aumentar a personalidade e valorizar a trajetória de cada produtor."
  },
  {
    id: "story-3",
    slug: "como-escolher-um-vinho",
    title: "Como escolher um vinho que realmente combina com a mesa",
    category: "Vinhos",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Do aromático ao mais encorpado, algumas regras simples fazem toda a diferença.",
    content:
      "Seleção de vinho nem sempre precisa ser complicada. Comece pelo que você vai comer, depois pela intensidade da bebida e por uma boa conversa entre paladar e textura. Em geral, pratos mais encorpados pedem vinhos com estrutura e menos acidez excessiva."
  },
  {
    id: "story-4",
    slug: "historia-do-produtor-vale-da-serra",
    title: "A história de um produtor que encontrou o lugar certo",
    category: "Vinhos",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1000&q=80",
    excerpt: "A família Costa encontrou no terroir a identidade do vinho que hoje selecionamos.",
    content:
      "A ideia de aliar tecnologia leve e cuidado no solo deu origem a uma pequena vinícola com presença genuína. O resultado ficou na bebida: um rótulo que fala diretamente com quem gosta de observar o sabor e a textura."
  }
];

export const featuredProducts = products.filter((product) => product.isFeatured);

export const orderStatuses = [
  "aguardando pagamento",
  "pagamento aprovado",
  "preparando pedido",
  "enviado",
  "entregue",
  "cancelado"
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2
  }).format(value);
}
