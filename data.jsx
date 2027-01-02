/* ============================================================
   LYNUS TECH — Content (pt-BR) + accent palettes
   ============================================================ */

// Accent palettes keyed by name. Each maps to the CSS custom props.
const ACCENTS = {
  azul:    { accent: "#6b8aff", accent2: "#36d0e8", name: "Azul" },
  laranja: { accent: "#ff8a3d", accent2: "#ffc24b", name: "Laranja" },
  ambar:   { accent: "#f5c518", accent2: "#ffe08a", name: "Âmbar" },
  verde:   { accent: "#34e0a1", accent2: "#7af0c8", name: "Verde" },
};

function hexToRgba(hex, a) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function applyAccent(name) {
  const a = ACCENTS[name] || ACCENTS.azul;
  const root = document.documentElement.style;
  root.setProperty("--accent", a.accent);
  root.setProperty("--accent-2", a.accent2);
  root.setProperty("--accent-soft", hexToRgba(a.accent, 0.14));
  root.setProperty("--accent-line", hexToRgba(a.accent, 0.34));
  root.setProperty("--accent-glow", hexToRgba(a.accent, 0.42));
}

const NAV = {
  links: [
    { label: "Diagnóstico", href: "#diagnostico" },
    { label: "Serviços",    href: "#servicos" },
    { label: "Quem faz",    href: "#quem-faz" },
    { label: "Perguntas",   href: "#perguntas" },
    { label: "Blog",        href: "blog.html" },
  ],
  cta: "Agendar diagnóstico",
};

// Links de WhatsApp com mensagem pronta
const WHATSAPP_NUMERO = "5599991754232";
const waLink = (texto) => "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(texto);

// Fora do português (idioma vem do i18n.js), o contato é só por e-mail: sem WhatsApp.
const SO_EMAIL = typeof window !== "undefined" && (window.LYNUS_LANG || "pt") !== "pt";
const EMAIL = "ricardoluz@lynustech.com.br";

const HERO = {
  title: ["Sistema de gestão", "feito por quem já", "viveu a operação."],
  titleAccentLine: 2,
  sub: "Consultoria de manutenção, PCM e financeiro e sistema de gestão sob medida para empresas de qualquer porte, inclusive as menores. Também cuidamos do marketing.",
  ctaPrimary: "Agendar diagnóstico",
  ctaSecondary: "Falar no WhatsApp",
  whatsapp: waLink("Olá, Ricardo. Vi o site da Lynus e quero entender o diagnóstico de processos."),
  ctaEmail: "Enviar e-mail",
  email: "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Diagnóstico de processos — Lynus"),
  note: "São José do Rio Preto, SP. Atendimento online em todo o Brasil.",
};

const FEATURES = {
  title: "Onde a empresa perde dinheiro sem perceber",
  sub: "Na maioria das operações, o problema não é falta de dado. É dado espalhado em planilha, nota fiscal, grupo de WhatsApp e cabeça de encarregado.",
  items: [
    { icon: "cart", title: "Compra sem processo",
      desc: "Pedido chega por WhatsApp, sem cotação registrada e sem alçada de aprovação. Ninguém sabe quanto foi comprado de quem, nem por quê." },
    { icon: "box", title: "Estoque que não bate",
      desc: "A peça some, o inventário nunca fecha e o mesmo item é comprado duas vezes porque ninguém confia no saldo." },
    { icon: "wrench", title: "Manutenção só corretiva",
      desc: "A preventiva existe no papel, mas vence sem ninguém ver. O equipamento para e a quebra custa várias vezes mais que a revisão." },
    { icon: "users", title: "RH no papel",
      desc: "Férias, documentos, ASO, treinamentos e EPI controlados em pastas e planilhas. O vencimento só aparece quando vira multa ou afastamento." },
    { icon: "coin", title: "Financeiro fechando no escuro",
      desc: "O custo por centro de custo sai no fim do mês, quando sai. Decisão de preço e de corte é tomada sem saber onde o dinheiro realmente foi." },
    { icon: "unlink", title: "Áreas que não conversam",
      desc: "Compras não vê o estoque, a manutenção não vê as compras e o financeiro recebe tudo depois. Cada área redigita o que a outra já lançou." },
  ],
};

const DIAGNOSTICO = {
  eyebrow: "Oferta de entrada",
  boxTitle: "Diagnóstico de Processos e Custos",
  boxText: "Escolhemos com você a área que mais dói, ou olhamos a empresa inteira. Pegamos os dados do jeito que estão e devolvemos um retrato claro de onde está o desperdício e onde agir primeiro.",
  entregas: [
    "Mapa dos processos atuais, com retrabalhos e pontos sem controle",
    "Indicadores da área levantados com os seus próprios dados",
    "Esboço das telas do sistema que resolve o problema",
    "Relatório com as 5 ações de maior retorno",
    "Reunião de apresentação com a gestão",
  ],
  cta: "Quero o diagnóstico",
  title: "Uma semana, valor fechado, sem contrato longo",
  sub: "Se depois disso fizer sentido automatizar, você já sabe exatamente o que o sistema precisa resolver. Se não fizer, o relatório continua seu.",
  dias: [
    { d: "Dia 1",      t: "Conversa com as áreas",             x: "Como compras, estoque, RH, financeiro e manutenção trabalham hoje." },
    { d: "Dia 2 a 4",  t: "Levantamento de dados e fluxos",    x: "Planilhas, notas fiscais, requisições, ordens de serviço e relatórios do sistema atual." },
    { d: "Dia 5 e 6",  t: "Análise e desenho da solução",      x: "Indicadores por área e esboço das telas do sistema recomendado." },
    { d: "Dia 7",      t: "Apresentação",                      x: "Resultado, prioridades e quais módulos resolvem primeiro." },
  ],
};

const SERVICOS = {
  title: "Serviços",
  cols2: true,
  items: [
    { id: "manutencao-pcm", title: "Consultoria em manutenção e PCM", icon: "wrench", href: "#contato", link: "Falar sobre manutenção e PCM",
      desc: "Colocamos a manutenção para rodar planejada, com a sua equipe e os recursos que você já tem. Para frota, máquinas e instalações.",
      itens: ["Plano de preventiva por km, hora ou data", "Planejamento e programação semanal dos serviços", "Rotina de ordem de serviço e controle de backlog", "Indicadores: MTBF, MTTR, disponibilidade e custo por equipamento", "Peças críticas definidas junto com o estoque e as compras"] },
    { id: "financeiro", title: "Consultoria financeira", icon: "coin", href: "#contato", link: "Falar sobre financeiro",
      desc: "Organizamos o financeiro para você saber para onde o dinheiro vai antes de o mês fechar.",
      itens: ["Rotina de contas a pagar e a receber", "Fluxo de caixa realizado e projetado", "DRE gerencial", "Custo por centro de custo"] },
    { id: "sob-medida", title: "Sistemas sob medida", icon: "flow", href: "#sistemas", link: "Ver os sistemas",
      desc: "Sistema desenhado para o jeito que a sua empresa trabalha, no lugar das planilhas.",
      itens: ["Módulos de gestão que conversam entre si", "Aplicativo para quem está no campo", "Painéis de indicadores", "Integração com o ERP que você já usa"] },
    { id: "marketing", title: "Marketing", icon: "megaphone", href: "#contato", link: "Falar sobre marketing",
      desc: "Cuidamos da presença da empresa na internet, da primeira impressão até o contato chegar no seu WhatsApp.",
      itens: ["Redes sociais: calendário, textos, artes e publicação", "Anúncios no Google, Instagram e Facebook", "Site e página de vendas", "Google: perfil da empresa e posição nas buscas", "Identidade visual: logo, cores e materiais", "Relatório mensal com investimento e contatos recebidos"] },
  ],
};

const SOLUCOES = {
  eyebrow: "Sistemas",
  title: "Sistema de gestão por módulos",
  sub: "Sistema de gestão empresarial para pequenas empresas e para operações maiores. Você começa pelo módulo que mais dói e liga o próximo sem redigitar.",
  items: [
    { id: "manutencao", title: "Manutenção e PCM", icon: "wrench", href: "sistema-de-manutencao-pcm.html", wide: true,
      desc: "A preventiva avisa antes de vencer e cada equipamento tem histórico e custo registrados.",
      itens: ["Ordens de serviço e preventiva por km, hora ou data", "Backlog, MTBF e MTTR", "Frota, máquinas e instalações"] },
    { id: "financeiro", title: "Financeiro e custos", icon: "coin", href: "sistema-financeiro.html",
      desc: "Decisão de preço e de corte sem esperar o fechamento do mês.",
      itens: ["Contas a pagar e a receber", "Fluxo de caixa e DRE gerencial", "Custo por centro de custo"] },
    { id: "compras", title: "Compras para empresas", icon: "cart", href: "sistema-de-compras.html",
      desc: "Da requisição ao pedido, com histórico de fornecedor e aprovação registrada.",
      itens: ["Requisição, cotação e comparativo", "Aprovação por alçada", "Pedido de compra e recebimento"] },
    { id: "estoque", title: "Controle de estoque", icon: "box", href: "sistema-de-estoque-e-almoxarifado.html",
      desc: "Saldo confiável, com cada saída ligada a quem retirou e para onde foi.",
      itens: ["Entradas, saídas e transferências", "Inventário e ponto de pedido", "Consumo por centro de custo"] },
    { id: "rh", title: "RH e departamento pessoal", icon: "users", href: "sistema-de-rh.html",
      desc: "Cadastro e rotinas dos colaboradores, com alerta antes de vencer.",
      itens: ["Admissão e documentos", "Férias, ASO e treinamentos", "Controle de entrega de EPI"] },
    { id: "pdv", title: "Sistema PDV para loja", icon: "receipt", href: "sistema-pdv.html",
      desc: "Frente de caixa no balcão, com estoque e financeiro atualizados na hora.",
      itens: ["Frente de caixa com atalhos e leitor de código", "Vendas, orçamentos e clientes com crédito", "Estoque, contas a pagar e a receber e DRE"] },
    { id: "oficina", title: "Gestão de oficina mecânica", icon: "car", href: "sistema-para-oficina-mecanica.html",
      desc: "Do check-in do veículo à nota fiscal de serviço, sem papel perdido.",
      itens: ["Check-in, checklist de inspeção e fotos", "OS com orçamento, assinatura e WhatsApp", "Peças, vendas, caixa e NFS-e"] },
    { id: "paineis", title: "Painéis, apps e integrações", icon: "plug", href: "integracoes-e-apps.html",
      desc: "A informação lançada no campo e vista pela gestão, sem esperar o fim do mês.",
      itens: ["Painéis de indicadores dentro do próprio sistema", "Aplicativo sob medida, offline", "Integração com ERP, telemetria e planilhas"] },
  ],
};

const VANTAGENS = [
  { icon: "deploy",   title: "Implantação",       desc: "Baixos custos de implantação, integração e customização." },
  { icon: "cloud",    title: "Infra em nuvem",    desc: "Opção de infraestrutura em nuvem (SaaS), sem custos adicionais." },
  { icon: "discount", title: "Descontos especiais", desc: "Descontos especiais para grandes volumes." },
  { icon: "headset",  title: "Atendimento",       desc: "Atendimento direto do fabricante em português." },
  { icon: "shield",   title: "Segurança de dados", desc: "Criptografia e backups automáticos para proteger suas informações." },
];

const PROCESSO = {
  title: "Como um projeto acontece",
  etapas: [
    { t: "Diagnóstico",           x: "Entendemos a operação e medimos o custo atual." },
    { t: "Escopo e proposta",     x: "Prazo, valor e entregas definidos por escrito antes de começar." },
    { t: "Entregas curtas",       x: "Versões funcionando a cada duas semanas, testadas com a sua equipe." },
    { t: "Implantação e suporte", x: "Treinamento de quem usa e acompanhamento após a entrada em produção." },
  ],
};

const FAQ = {
  title: "Perguntas frequentes",
  items: [
    { q: "Preciso contratar todos os módulos?",
      a: "Não. A maioria dos clientes começa por uma área, geralmente compras e estoque ou manutenção, e adiciona as outras quando a primeira já está rodando." },
    { q: "Já uso um ERP. Vocês substituem?",
      a: "Não necessariamente. Muitas vezes o ERP cuida bem do fiscal e do contábil, e o que falta é o controle do dia a dia da operação. Nesse caso, integramos os dois." },
    { q: "Meus dados estão bagunçados em planilhas.",
      a: "É o ponto de partida mais comum. A organização desses dados faz parte do diagnóstico." },
    { q: "Como ficam a segurança e a LGPD?",
      a: "Os dados ficam sob contrato de confidencialidade, com acesso restrito por perfil. Informações pessoais de colaboradores são tratadas conforme a LGPD." },
    { q: "Como funciona o atendimento a distância?",
      a: "Atendemos empresas de todo o Brasil a partir de São José do Rio Preto. Levantamento, reuniões, entregas e treinamento acontecem por videochamada, e o sistema roda na nuvem, acessível de qualquer unidade. Quando o projeto exige, fazemos visita presencial à operação." },
  ],
};

const CONTATO = {
  title: "Descubra onde sua operação está perdendo dinheiro",
  sub: SO_EMAIL
    ? "Preencha em 30 segundos. A conversa continua por e-mail, direto com o Ricardo."
    : "Preencha em 30 segundos. A conversa continua no WhatsApp ou por e-mail, direto com o Ricardo.",
  email: EMAIL,
  local: "São José do Rio Preto, SP. Atendimento em todo o Brasil.",
  portes: ["até 20", "de 21 a 50", "de 51 a 200", "mais de 200"],
  servicos: ["Consultoria de manutenção e PCM", "Consultoria financeira", "Sistema sob medida", "Diagnóstico de processos", "Marketing", "Ainda não sei"],
  privacidade: "Seus dados são usados para retornar o contato.",
};

const FOOTER = {
  tagline: "Consultoria e sistemas sob medida para empresas de operação.",
  cols: [
    { h: "Site", items: [
      { label: "Diagnóstico", href: "#diagnostico" },
      { label: "Serviços",    href: "#servicos" },
      { label: "Quem faz",    href: "#quem-faz" },
      { label: "Perguntas",   href: "#perguntas" },
      { label: "Blog",        href: "blog.html" },
      { label: "Privacidade", href: "privacidade.html" },
    ] },
    { h: "Soluções", items: [
      { label: "Software sob medida", href: "desenvolvimento-de-sistemas-sob-medida.html" },
      { label: "Diagnóstico de processos", href: "diagnostico-de-processos.html" },
      { label: "Compras para empresas", href: "sistema-de-compras.html" },
      { label: "Controle de estoque", href: "sistema-de-estoque-e-almoxarifado.html" },
      { label: "Gestão de manutenção", href: "sistema-de-manutencao-pcm.html" },
      { label: "RH", href: "sistema-de-rh.html" },
      { label: "Financeiro", href: "sistema-financeiro.html" },
      { label: "Sistema PDV", href: "sistema-pdv.html" },
      { label: "Oficina", href: "sistema-para-oficina-mecanica.html" },
      { label: "Aplicativo sob medida", href: "integracoes-e-apps.html" },
    ] },
    { h: "Contato", items: [
      ...(SO_EMAIL ? [] : [{ label: "WhatsApp", href: waLink("Olá, Ricardo. Vi o site da Lynus."), external: true }]),
      { label: "ricardoluz@lynustech.com.br", href: "mailto:ricardoluz@lynustech.com.br" },
      { label: "São José do Rio Preto, SP" },
    ] },
  ],
  copyright: "© 2026 Lynus Tecnologia. Todos os direitos reservados. CNPJ 68.200.725/0001-67",
};

/* ---- reliable visibility manager (IntersectionObserver is flaky in sandbox) ---- */
const _visList = [];
function observeVisible(el, cb) {
  if (!el) return;
  _visList.push({ el, cb, done: false });
}
function _checkVisible() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  for (const item of _visList) {
    if (item.done || !item.el.isConnected) continue;
    const r = item.el.getBoundingClientRect();
    if (r.top < vh * 0.9 && r.bottom > 0) {
      item.done = true;
      item.cb();
    }
  }
}
window.addEventListener("scroll", _checkVisible, { passive: true });
window.addEventListener("resize", _checkVisible);
function startVisibility() {
  _checkVisible();
  requestAnimationFrame(_checkVisible);
  setTimeout(_checkVisible, 120);
}

const SOBRE = {
  eyebrow: "Quem faz",
  title: "Quem está por trás da Lynus",
  paragrafos: [
    "Ricardo Luz é administrador de empresas com MBA em Logística. Antes de desenvolver software, passou anos em rotinas administrativas, almoxarifado, suprimentos e planejamento de manutenção de equipamentos pesados.",
    "Por isso a Lynus não precisa de tradução para requisição, alçada, inventário, OS ou centro de custo. Ela já sabe onde o controle costuma quebrar entre uma área e outra.",
  ],
  trajeto: [
    { t: "Administrativo e almoxarifado", x: "Rotinas administrativas, estoque de peças, entradas e saídas" },
    { t: "Suprimentos",                   x: "Compras, fornecedores e custo de reposição" },
    { t: "Planejamento de manutenção",    x: "PCM de linha amarela e frota diesel, até supervisor de planejamento" },
    { t: "Desenvolvimento full stack",    x: "Sistemas web, apps Android e iOS e automação" },
  ],
  clientesEyebrow: "Clientes",
  clientesTitulo: "Operações reais rodando com a Lynus",
  clientesTexto: "Empresas de campo, frota e equipamento pesado: o mesmo tipo de operação em que a Lynus nasceu.",
  // Cliente novo: logo em clientes/ (PNG transparente, ~640px) e a cor principal da marca em "cor".
  clientes: [
    { nome: "Oliveira Locações", segmento: "Locação de caminhões e guindastes", cor: "#ffe400",
      logo: "clientes/oliveira-locacoes.png", w: 640, h: 358 },
    { nome: "Center Truck", segmento: "", cor: "#e3001b",
      logo: "clientes/center-truck.png", w: 934, h: 513 },
    { nome: "Eleva Truck", segmento: "", cor: "#ec6f1f",
      logo: "clientes/eleva-truck.png", w: 923, h: 569 },
    { nome: "Safe Truck", segmento: "", cor: "#2b33d6",
      logo: "clientes/safe-truck.png", w: 526, h: 412 },
  ],
};

window.LYNUS = { ACCENTS, applyAccent, hexToRgba, NAV, HERO, FEATURES, DIAGNOSTICO, SERVICOS, SOLUCOES, VANTAGENS, PROCESSO, FAQ, CONTATO, FOOTER, SOBRE, WHATSAPP_NUMERO, waLink, SO_EMAIL, observeVisible, startVisibility };
