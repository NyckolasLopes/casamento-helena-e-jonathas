export interface PixConfig {
  keyType: 'cpf' | 'cnpj' | 'email' | 'phone' | 'evp';
  key: string;
  merchantName: string;
  merchantCity: string;
  txid: string;
  whatsapp?: string;
}

export const DEFAULT_PIX_CONFIG: PixConfig = {
  keyType: 'email',
  key: '',
  merchantName: 'HELENA E JONATHAS',
  merchantCity: 'PORTO ALEGRE',
  txid: 'CASAMENTOHEJ',
  whatsapp: '',
};

export const WEDDING_INFO = {
  couple: {
    bride: 'Helena',
    groom: 'Jonathas',
    fullName: 'Helena e Jonathas',
    monogram: 'HJ',
  },
  concept: {
    title: 'À sombra da figueira',
    poeticLead: 'Toda grande história encontra um lugar para florescer.',
    closingQuote: 'A gente escolheu viver tudo juntos e isso inclui o para sempre.',
    identityNote: 'A figueira identifica. O monograma assina. As flores acolhem.',
  },
  date: {
    iso: '2027-04-24T16:00:00-03:00',
    formattedShort: '24.04.2027',
    dayOfWeek: 'Sábado',
    day: '24',
    month: 'Abril',
    year: '2027',
    time: '16:00',
    city: 'Porto Alegre · RS',
  },
  venue: {
    name: 'Sítio da Figueira',
    address: 'Estrada Retiro da Ponta Grossa, 2100',
    neighborhood: 'Ponta Grossa, Porto Alegre - RS',
    fullAddress: 'Estrada Retiro da Ponta Grossa, 2100 - Ponta Grossa, Porto Alegre - RS',
    lat: -30.1846,
    lng: -51.2248,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sitio+da+Figueira+Estrada+Retiro+da+Ponta+Grossa+2100+Porto+Alegre+RS',
    wazeUrl:
      'https://waze.com/ul?q=Estrada%20Retiro%20da%20Ponta%20Grossa%202100%20Porto%20Alegre%20RS&navigate=yes',
  },
  welcome: {
    eyebrow: 'SEJAM BEM-VINDOS',
    title: 'UNINDO SONHOS SOB A FIGUEIRA',
    subtitle: 'A melhor forma de compartilhar esse momento com vocês é unindo sonhos.',
    body: 'Aqui vamos contar a vocês, queridos amigos e familiares, os momentos mais marcantes da nossa história de amor. A contagem regressiva começa, o frio na barriga e toda a ansiedade do dia mais esperado de nossas vidas nos enche de alegria em tê-los ao nosso lado. Vamos juntos nesse grande sonho, o dia em que uniremos nossas almas e corpos para sempre, o dia do nosso casamento.',
  },
  story: {
    eyebrow: 'NOSSA HISTÓRIA',
    title: 'COMO É BOM RECORDAR',
    subtitle: 'Conheça os detalhes da nossa caminhada até esse grande sonho do nosso casamento.',
    body: 'Quando nos conhecemos, nem imaginávamos que um dia tudo isso acabaria como um final de conto de fadas, com a realização do nosso grande sonho: o casamento! O coração aperta, o dia está chegando, e começa a passar um filme de tudo o que passamos para chegar até aqui. E como é bom relembrar cada pedacinho da nossa história de amor.',
  },
  events: [
    {
      id: 'cerimonia',
      label: 'CERIMÔNIA',
      title: '24 de Abril · 16h00',
      subtitle: 'Sítio da Figueira',
      description:
        'Não percam nossa linda e emocionante cerimônia ao entardecer sob a figueira. Contamos com vocês para tornar esse dia ainda mais especial!',
      icon: 'tree' as const,
    },
    {
      id: 'festa',
      label: 'RECEPÇÃO & FESTA',
      title: 'Pôr do Sol & Noite',
      subtitle: 'Parrilla, música e brinde',
      description:
        'Com muita alegria no coração, convidamos vocês para celebrarem o amor conosco e criar memórias incríveis juntos até a madrugada!',
      icon: 'champagne' as const,
    },
    {
      id: 'chabar',
      label: 'CHÁ BAR',
      title: 'Pré-Celebração',
      subtitle: 'Data em breve',
      description:
        'As comemorações já começaram! Venham brindar, compartilhar risadas e celebrar bons momentos com quem amamos antes do grande dia.',
      icon: 'glasses' as const,
    },
    {
      id: 'dicas',
      label: 'DICAS & TRAJE',
      title: 'Passeio Completo',
      subtitle: 'Conforto para jardim',
      description:
        'Nossa cerimônia acontece ao ar livre no gramado sob a figueira. Sugerimos sapatos confortáveis ou salto bloco e chegada às 15h30.',
      icon: 'tulip' as const,
    },
  ],
  photos: [
    {
      id: 'ocean',
      src: './images/couple-ocean.jpg',
      alt: 'Helena e Jonathas abraçados no mar ao pôr do sol',
      caption: 'O mar, o entardecer e o abraço que sempre é casa.',
      aspect: 'portrait' as const,
      focal: '50% 35%',
    },
    {
      id: 'beach-sand',
      src: './images/couple-beach-sand.jpg',
      alt: 'Helena e Jonathas na areia da praia com seus nomes escritos',
      caption: 'Helena e Jonathas — escrito na areia e guardado para sempre.',
      aspect: 'portrait' as const,
      focal: '50% 45%',
    },
    {
      id: 'sunset-walk',
      src: './images/couple-moment-3.jpg',
      alt: 'Helena e Jonathas trocando olhares apaixonados ao entardecer',
      caption: 'Cada passo juntos nos trouxe até a sombra da figueira.',
      aspect: 'portrait' as const,
      focal: '50% 25%',
    },
    {
      id: 'marina',
      src: './images/couple-marina.jpg',
      alt: 'Helena segurando o véu e Jonathas brincando no píer',
      caption: 'Leveza, riso solto e o começo da nossa maior aventura.',
      aspect: 'landscape' as const,
      focal: '50% 30%',
    },
  ],
  menu: [
    {
      id: 'entradas',
      title: 'Entradas',
      note: 'Servidas na recepção de boas-vindas',
      items: [
        'Pão de alho',
        'Pão parrilheiro',
        'Linguiça campeira',
        'Coração de frango',
        'Queijo coalho com mel',
        'Batata assada coberta com creme de gorgonzola, azeite de oliva, bacon em cubos e cebolinha verde',
        'Provoleta: provolone assado com cobertura de Sweet Chilli de pimenta e adobo',
      ],
    },
    {
      id: 'saladas',
      title: 'Mini Saladas',
      note: 'Passadas em cumbucas',
      items: ['Batata inglesa e maionese', 'Mix de folhas nobres'],
    },
    {
      id: 'carnes',
      title: 'Carnes',
      note: 'Tábua de carnes passada na parrilla',
      items: [
        'Sobrecoxa desossada',
        'Vazio ao creme de gorgonzola',
        'Entrecot finalizado com calda de manteiga e alecrim',
        'Assado de tiras ao pesto',
        'Entranha barbecue de goiabada',
        'Picanha em tiras',
        'Matambrito suíno à la pizza',
        'Cordeiro com geleia de hortelã',
        'Cebola assada',
      ],
    },
    {
      id: 'iguarias',
      title: 'Iguarias Quentes',
      note: 'Acompanhamentos servidos à mesa',
      items: [
        'Polenta frita',
        'Pimentão recheado',
        'Aipim frito',
        'Purê de moranga',
        'Massa penne aos quatro-queijo',
        'Massa penne ao sugo',
        'Arroz biro biro',
      ],
    },
    {
      id: 'sobremesa',
      title: 'Sobremesa & Madrugada',
      note: 'Doce final e recarga para a pista',
      items: [
        'Petit de doce de leite com flor de sal e sorvete de creme',
        'Mesa de doces finos',
        'Lanche da madrugada: Hamburguinho + fritas',
      ],
    },
    {
      id: 'bebidas',
      title: 'Bebidas',
      note: 'Servidas durante toda a festa',
      items: [
        'Refri normal e zero',
        'Água com e sem gás',
        'Suco',
        'Cerveja Heineken e Heineken Zero',
      ],
    },
  ],
  godparents: {
    eyebrow: 'MANUAL DOS PADRINHOS',
    title: 'NOSSA SINGELA HOMENAGEM',
    subtitle:
      'Vocês fazem parte da nossa história e tornam o nosso grande dia ainda mais colorido e especial.',
    madrinhas: {
      title: 'Madrinhas',
      text: 'Querida madrinha, o importante é que você se sinta ainda mais linda. A nossa sugestão é que você escolha um vestido liso e em cor vibrante que valorize a sua beleza para colorir o nosso dia.',
      footnote: 'As cores acima são inspirações vibrantes — sinta-se livre dentro dessa alegria!',
      swatches: [
        { name: 'Vermelho Tulipa', hex: '#D62839' },
        { name: 'Rosa Fúcsia', hex: '#D52D78' },
        { name: 'Laranja Apricot', hex: '#EF6F4A' },
        { name: 'Amarelo Sol', hex: '#E7B841' },
        { name: 'Verde Esmeralda', hex: '#2D8A56' },
        { name: 'Azul Royal', hex: '#2663B8' },
      ],
    },
    padrinhos: {
      title: 'Padrinhos',
      text: 'Querido padrinho, pedimos que use terno azul, camisa branca e sem gravata.',
      details: [
        'Terno azul (marinho ou azul fechado)',
        'Camisa social branca',
        'Sem gravata — elegância leve ao entardecer',
      ],
    },
  },
};
