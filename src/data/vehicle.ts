export const INTEREST_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfuSBNCmlwZVNpAHISusLiGNuS00sPdGekUY7mfc9rnIUs0lQ/viewform?usp=publish-editor';

export interface GalleryPhoto {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_car_showroom_1797028032089.jpg',
  alt: 'Cupê esportivo cinza ágata metálico estacionado em pavilhão arquitetônico de concreto e travertino ao entardecer',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'exterior',
    label: 'Vista Externa',
    caption: 'Pintura Cinza Ágata Metálico original de fábrica com proteção PPF frontal integral.',
    src: '/src/assets/images/hero_car_showroom_1797028032089.jpg',
    alt: 'Perfil dianteiro três-quartos do cupê esportivo em pavilhão minimalista',
  },
  {
    id: 'cockpit',
    label: 'Cockpit & Couro',
    caption: 'Acabamento bicolor Preto e Couro Sela com costuras contrastantes e alumínio escovado.',
    src: '/src/assets/images/car_interior_cockpit_1797028032782.jpg',
    alt: 'Interior do veículo com volante esportivo e bancos em couro marrom sela',
  },
  {
    id: 'wheel',
    label: 'Rodas & Cerâmica',
    caption: 'Rodas forjadas aro 20" em antracite acetinado com discos carbono-cerâmicos e pinças bronze.',
    src: '/src/assets/images/car_wheel_detail_1797028032729.jpg',
    alt: 'Detalhe da roda esportiva forjada aro 20 com disco ventilado e pinça bronze',
  },
];

export const ROAD_EXPERIENCE_IMAGE = {
  src: '/src/assets/images/car_rear_three_quarter_1797028032450.jpg',
  alt: 'Cupê grand tourer cinza metálico em mirante de serra ao pôr do sol para entrega e test-drive',
};

export const KEY_METRICS = [
  { label: 'Ano / Modelo', value: '2024 / 2024' },
  { label: 'Quilometragem', value: '12.400 km' },
  { label: 'Potência · 0–100 km/h', value: '450 cv · 3,7 s' },
  { label: 'Valor à Vista', value: 'R$ 890.000' },
];

export const PROVENANCE_ITEMS = [
  {
    index: '01.',
    title: 'Único dono e histórico integral',
    detail: 'Manual, chave reserva e todas as revisões registradas em concessionária autorizada.',
  },
  {
    index: '02.',
    title: 'Laudo cautelar 100% aprovado',
    detail: 'Estrutura, pintura de fábrica e mecânica periciadas sem apontamentos ou retoques.',
  },
  {
    index: '03.',
    title: 'Proteção PPF e vitrificação',
    detail: 'Película regenerativa aplicada em todo o conjunto frontal, para-lamas e retrovisores.',
  },
  {
    index: '04.',
    title: 'Documentação 2026 regularizada',
    detail: 'IPVA integralmente quitado, licenciamento em dia e transferência imediata sem ônus.',
  },
];

export interface SpecCategory {
  id: 'motor' | 'chassi' | 'cabine';
  label: string;
  rows: { label: string; value: string }[];
}

export const SPEC_CATEGORIES: SpecCategory[] = [
  {
    id: 'motor',
    label: 'Motor & Desempenho',
    rows: [
      { label: 'Motorização', value: '3.0 Boxer 6 cilindros Biturbo' },
      { label: 'Potência máxima', value: '450 cv a 6.500 rpm' },
      { label: 'Torque máximo', value: '530 Nm (2.300–5.000 rpm)' },
      { label: 'Transmissão', value: 'PDK dupla embreagem · 8 marchas' },
      { label: 'Aceleração 0–100 km/h', value: '3,7 segundos' },
      { label: 'Velocidade máxima', value: '308 km/h' },
    ],
  },
  {
    id: 'chassi',
    label: 'Chassi & Frenagem',
    rows: [
      { label: 'Tração', value: 'Traseira com diferencial vetorizado' },
      { label: 'Suspensão', value: 'Adaptativa eletrônica (PASM Sport)' },
      { label: 'Sistema de freios', value: 'Discos carbono-cerâmicos perfurados' },
      { label: 'Rodas dianteiras / traseiras', value: 'Forjadas aro 20" / 21" antracite' },
      { label: 'Pneus instalados', value: 'Michelin Pilot Sport 4S · 85% vida útil' },
      { label: 'Direção', value: 'Eletromecânica de relação variável' },
    ],
  },
  {
    id: 'cabine',
    label: 'Cabine & Tecnologia',
    rows: [
      { label: 'Revestimento interno', value: 'Couro integral Preto e Sela Cognac' },
      { label: 'Bancos dianteiros', value: 'Esportivos 18 vias com memória' },
      { label: 'Sistema de áudio', value: 'Bose Surround 12 alto-falantes' },
      { label: 'Pacote dinâmico', value: 'Sport Chrono com seletor no volante' },
      { label: 'Iluminação', value: 'Faróis Matrix LED adaptativos' },
      { label: 'Conectividade', value: 'Apple CarPlay sem fio e telemetria' },
    ],
  },
];

export const ACQUISITION_STEPS = [
  {
    index: '01.',
    title: 'Envio de interesse',
    description:
      'Clique em "Tenho interesse" e preencha seus dados no formulário oficial em menos de 1 minuto.',
  },
  {
    index: '02.',
    title: 'Vistoria e test-drive privado',
    description:
      'Nossa equipe agenda atendimento reservado em São Paulo ou envia dossiê em vídeo de alta definição.',
  },
  {
    index: '03.',
    title: 'Transferência e entrega segurada',
    description:
      'Contrato transparente, validação cartorial e transporte em cegonha fechada para todo o Brasil.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Recebi o laudo completo antes mesmo da visita. A negociação levou 48 horas e o carro foi entregue em Curitiba exatamente como documentado.',
    name: 'Rafael Mendonça',
    role: 'Diretor Industrial · Curitiba, PR',
  },
  {
    quote:
      'Atendimento objetivo, sem intermediários confusos. Fiz o test-drive com hora marcada e toda a transferência foi resolvida no mesmo dia.',
    name: 'Camila Duarte',
    role: 'Arquiteta · São Paulo, SP',
  },
];
