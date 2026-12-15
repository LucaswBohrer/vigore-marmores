export const WHATS = "5551991492069";
export const WHATS_EXIBIDO = "(51) 99149-2069";
export const ENDERECO = "Alfredo Muller, 215 · Canudos · Novo Hamburgo/RS";
export const EMAIL = "vigoremarmoresegranitos@gmail.com";

export type Material = {
  id: string;
  nome: string;
  familia: string;
  descricao: string;
  onde: string;
  base: string;
  veio: string;
  veio2: string;
  textoClaro?: boolean;
};

/* Materiais nomeados em entregas reais da Vigore. As amostras são texturas
   ilustrativas geradas em CSS — não são foto da chapa real. */
export const MATERIAIS: Material[] = [
  {
    id: "branco-parana",
    nome: "Branco Paraná",
    familia: "Mármore natural",
    descricao:
      "O clássico da casa: ilha de cozinha, lareira e acabamento talhado 100% à mão. Nas versões Monte Vitta e Damalisco, com acabamento escovado.",
    onde: "Ilhas, cozinhas, lareiras",
    base: "#efe9dd",
    veio: "#b9a888",
    veio2: "#d8cdb4",
  },
  {
    id: "preto-sao-gabriel",
    nome: "Preto São Gabriel escovado",
    familia: "Granito natural",
    descricao:
      "O protagonista das áreas gourmet: ilha sob medida com cooktop, churrasqueira revestida e lareira com ângulos em 45° chanfrados.",
    onde: "Áreas gourmet, lareiras, lavanderias",
    base: "#23272b",
    veio: "#4a5058",
    veio2: "#33383e",
    textoClaro: true,
  },
  {
    id: "dekton",
    nome: "Dekton",
    familia: "Ultracompacto",
    descricao:
      "A superfície ultracompacta que a bio da Vigore anuncia ao lado da pedra natural, para bancadas sob medida de cozinha, banheiro e gourmet.",
    onde: "Bancadas de cozinha e banheiro",
    base: "#8d9299",
    veio: "#6d7278",
    veio2: "#a7adb4",
    textoClaro: true,
  },
  {
    id: "quartzo-branco",
    nome: "Quartzo branco",
    familia: "Superfície de quartzo",
    descricao:
      "Ilha que integra o “coração da casa”, banheiro pequeno sem perder elegância e recepção comercial — entregas reais da Vigore.",
    onde: "Ilhas, banheiros, recepções",
    base: "#f4f2ec",
    veio: "#cfccc2",
    veio2: "#e3e0d6",
  },
  {
    id: "travertino",
    nome: "Travertino",
    familia: "Pedra natural",
    descricao:
      "Bancada entregue em Campo Bom com a Amplitude Ambientes — a pedra de veios horizontais e textura porosa que aquece o ambiente.",
    onde: "Bancadas e revestimentos",
    base: "#e2d3b8",
    veio: "#c3ab84",
    veio2: "#d3bf9c",
  },
  {
    id: "basalto",
    nome: "Basalto escovado",
    familia: "Pedra natural",
    descricao:
      "Matéria-prima da entrega na Box Modular, com a Móveis AWP Design — escuro, denso e com o toque fosco do acabamento escovado.",
    onde: "Bancadas e peças sob medida",
    base: "#3a3f42",
    veio: "#565d61",
    veio2: "#2c3033",
    textoClaro: true,
  },
];

export const AMBIENTES = [
  {
    nome: "Cozinha e ilha",
    detalhe:
      "Bancada e ilha sob medida — a ilha como integração do “coração da casa”, com rebaixo americano e cuba invisível entre as entregas.",
  },
  {
    nome: "Área gourmet",
    detalhe:
      "Churrasqueira revestida em pedra natural, ilha com cooktop e espaço para receber — o preto escovado é o protagonista.",
  },
  {
    nome: "Banheiro",
    detalhe:
      "Cuba esculpida, nicho e bancada — do banho social em Preto Via Láctea ao banheiro pequeno em quartzo branco.",
  },
  {
    nome: "Escada e hall",
    detalhe:
      "Escada sob medida do hall de entrada, da medição técnica à instalação com acabamento de alto padrão.",
  },
  {
    nome: "Lareira",
    detalhe:
      "Lareiras em São Gabriel e Branco Paraná escovados, com ângulos em 45° chanfrados e acabamento talhado à mão.",
  },
  {
    nome: "Lavanderia e recepção",
    detalhe:
      "Lavanderia em granito com bordas rebaixadas e recepção comercial em quartzo branco — pedra também onde o uso é intenso.",
  },
];

export const ENTREGAS = [
  { obra: "Ilha em Branco Paraná", parceiro: "Feronni Móveis", cidade: "Novo Hamburgo e região" },
  { obra: "Área gourmet em preto escovado", parceiro: "entrega da casa", cidade: "Novo Hamburgo e região" },
  { obra: "Escada de hall de entrada", parceiro: "Arq. Rafael Spindler", cidade: "prédio residencial" },
  { obra: "Bancada em travertino", parceiro: "Amplitude Ambientes", cidade: "Campo Bom" },
  { obra: "Basalto escovado", parceiro: "Box Modular · Móveis AWP", cidade: "entrega comercial" },
  { obra: "Recepção em quartzo branco", parceiro: "Residencial Valence", cidade: "entrega comercial" },
  { obra: "Pedra Paraná para cliente Kim", parceiro: "entrega da casa", cidade: "Porto Alegre" },
  { obra: "Churrasqueira em quartzo cinza", parceiro: "Leju Arquitetura", cidade: "Gramado · Aspen Mountain" },
];

export const FAQ = [
  {
    p: "Vocês fazem a medição no local?",
    r: "Sim — a medição técnica faz parte do processo da Vigore: é dela que sai o corte sob medida, da escada do hall à bancada da cozinha. Combine o dia pelo WhatsApp.",
  },
  {
    p: "Quais materiais vocês trabalham?",
    r: "Pedra natural e Dekton são o carro-chefe: mármores, granitos, quartzitos, ultracompactos e superfícies de quartzo. Branco Paraná e Preto São Gabriel escovado estão entre os mais entregues.",
  },
  {
    p: "Atendem só Novo Hamburgo?",
    r: "A base é Novo Hamburgo e região, com entregas evidenciadas também em Campo Bom, Porto Alegre e Gramado. Informe sua cidade no pedido de orçamento.",
  },
  {
    p: "Como peço um orçamento?",
    r: "Monte a ordem de corte aqui na página — ambiente, material, medida aproximada e cidade — e ela cai no WhatsApp da Vigore com a mensagem pronta. Se já tiver projeto de arquiteto, mencione na conversa.",
  },
  {
    p: "Como cuido da pedra depois de instalada?",
    r: "Dicas da própria Vigore: limpeza só com água e sabão, nada de químicos com corante, não apoiar objetos quentes direto na pedra, impermeabilização para dar vida útil e longe de latas e pregos que enferrujam.",
  },
];
