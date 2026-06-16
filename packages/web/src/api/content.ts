// Static content extracted from the CANVA CASH e-book.
// Single source of truth for products, steps, FAQ, etc.

export const PRODUCTS = [
  {
    slug: "planilhas-financeiras",
    num: 1,
    icon: "💰",
    name: "Planilhas Editáveis de Organização Financeira",
    short: "Planilhas lindas e funcionais para controle de gastos, metas e orçamento.",
    profitMin: 27,
    profitMax: 97,
    profitLabel: "R$ 27 a R$ 97 por venda",
    desc: "Planilhas lindas e funcionais para controle de gastos, metas financeiras, orçamento mensal e planejamento de dívidas. Todo mundo quer organizar as finanças — a dor é real, urgente e recorrente.",
    steps: [
      "Pesquise \"planilha\" nos templates do Canva",
      "Personalize cores, fontes e adicione seu logo",
      "Crie versões temáticas e exporte em PDF editável",
    ],
    tip: "Crie um pacote com 5 planilhas e venda por R$ 47. Custo de produção: ZERO.",
  },
  {
    slug: "templates-instagram",
    num: 2,
    icon: "📱",
    name: "Pacotes de Templates para Instagram",
    short: "Kits de posts, stories, reels covers e destaques para perfis profissionais.",
    profitMin: 37,
    profitMax: 197,
    profitLabel: "R$ 37 a R$ 197 por venda",
    desc: "Kits de posts, stories, reels covers e destaques para perfis profissionais e empresas. Todo empreendedor precisa de conteúdo bonito mas não tem tempo nem habilidade para criar.",
    steps: [
      "Defina um nicho específico (restaurantes, coaches, lojas)",
      "Crie 30 templates: posts + stories + destaques",
      "Salve como Template Canva para o cliente personalizar",
    ],
    tip: "Templates para nicho específico vendem 3x mais que genéricos!",
  },
  {
    slug: "ebooks-mini-cursos",
    num: 3,
    icon: "📚",
    name: "E-books e Mini Cursos Visuais",
    short: "Guias, manuais, receituários e ebooks criados no Canva com visual profissional.",
    profitMin: 47,
    profitMax: 297,
    profitLabel: "R$ 47 a R$ 297 por venda",
    desc: "Guias, manuais, receituários e ebooks de dicas criados no Canva com visual profissional. Conhecimento empacotado de forma bonita tem alto valor percebido e margem de lucro de 100%.",
    steps: [
      "Capa impactante + carta do autor",
      "O problema que você resolve + o método",
      "Casos de sucesso + bônus surpresa + CTA final",
    ],
    tip: "Um e-book de receitas fitness com 50 receitas pode gerar R$ 2.700 com apenas 100 vendas a R$ 27.",
  },
  {
    slug: "convites-digitais",
    num: 4,
    icon: "🎉",
    name: "Convites Digitais Personalizados",
    short: "Convites para aniversários, casamentos, formaturas e festas temáticas — via WhatsApp.",
    profitMin: 15,
    profitMax: 80,
    profitLabel: "R$ 15 a R$ 80 por convite",
    desc: "Convites para aniversários, casamentos, formaturas, chá de bebê e festas temáticas — todos digitais para enviar por WhatsApp.",
    steps: [
      "Convite simples: R$ 15 a R$ 25",
      "Com animação (vídeo): R$ 35 a R$ 55",
      "Pacote festa completo: R$ 80 a R$ 150",
    ],
    tip: "Crie um portfólio no Instagram. Um cliente indica o outro. Em 3 meses você pode ter renda recorrente de convites.",
  },
  {
    slug: "identidade-visual",
    num: 5,
    icon: "💼",
    name: "Cartões de Visita e Identidade Visual",
    short: "Logos, papelaria empresarial, assinatura de e-mail e crachá.",
    profitMin: 50,
    profitMax: 500,
    profitLabel: "R$ 50 a R$ 500 por pacote",
    desc: "Logos, papelaria empresarial, assinatura de e-mail e crachá. Toda pequena empresa precisa de identidade visual mas não tem dinheiro para pagar agência.",
    steps: [
      "Só logo: R$ 80 a R$ 150",
      "Logo + cartão: R$ 150 a R$ 250",
      "Kit identidade completo: R$ 250 a R$ 500",
    ],
    tip: "Empresas pagam caro por identidade visual. Crie pacotes e ofereça upgrades.",
  },
  {
    slug: "planners-organizadores",
    num: 6,
    icon: "📅",
    name: "Planners, Agendas e Organizadores",
    short: "Planners digitais para rotina, produtividade, estudos, metas, dieta e treino.",
    profitMin: 27,
    profitMax: 77,
    profitLabel: "R$ 27 a R$ 77 ou R$ 9,90/mês recorrente",
    desc: "Planners digitais para rotina, produtividade, estudos, metas, dieta e treino — todos editáveis. Nichos quentes: estudantes de concurso, mães empreendedoras, fitness, freelancers.",
    steps: [
      "Escolha um nicho quente (concurso, fitness, mães)",
      "Crie um planner editável e bonito no Canva",
      "Ofereça versão única ou assinatura recorrente",
    ],
    tip: "100 assinantes a R$ 9,90/mês = R$ 990/mês de renda passiva!",
  },
  {
    slug: "materiais-educacionais",
    num: 7,
    icon: "🎓",
    name: "Materiais Educacionais e Apresentações",
    short: "Slides de aulas, apostilas, materiais didáticos e apresentações corporativas.",
    profitMin: 47,
    profitMax: 800,
    profitLabel: "R$ 47 a R$ 800 por projeto",
    desc: "Slides de aulas, apostilas, materiais didáticos, apresentações corporativas e infográficos educativos. Professores, coaches e empresas precisam de apresentações bonitas mas odeiam criar.",
    steps: [
      "Apresentação corporativa (20 slides): R$ 300 a R$ 800",
      "Apostila completa (50 páginas): R$ 150 a R$ 400",
      "Infográfico único: R$ 50 a R$ 150",
    ],
    tip: "Apresentações corporativas têm o maior ticket — foque em empresas e coaches.",
  },
] as const;

export const WHY_CANVA = [
  { icon: "🎁", title: "Gratuito para Começar", desc: "Versão grátis extremamente poderosa para iniciar sem investimento." },
  { icon: "🖱️", title: "Arrasta e Solta", desc: "Interface intuitiva: qualquer pessoa aprende em poucas horas." },
  { icon: "🎨", title: "+250.000 Templates", desc: "Templates profissionais prontos para personalizar e vender." },
  { icon: "📤", title: "Exporta em Tudo", desc: "PDF, PNG, MP4 e muito mais — entregue em qualquer formato." },
  { icon: "🌍", title: "170 Milhões de Usuários", desc: "Plataforma confiável usada por pessoas em todo o mundo." },
  { icon: "♾️", title: "Crie Uma Vez, Venda Sempre", desc: "Produza uma vez e venda para infinitas pessoas sem custo extra." },
];

export const HOW_STEPS = [
  { num: 1, title: "Escolher Produto", desc: "Comece com um único produto e foque toda sua energia nele." },
  { num: 2, title: "Mostrar Digital", desc: "Mostre antes e depois dos seus designs nas redes sociais." },
  { num: 3, title: "Definir Preço", desc: "Preço justo = cliente respeita. Não precifique por medo." },
  { num: 4, title: "Conteúdo Atrativo", desc: "Reels, dicas grátis e bastidores que atraem compradores." },
  { num: 5, title: "Escalar Vendas", desc: "Entenda por onde a venda veio e duplique o esforço." },
];

export const SELL_PLATFORMS = [
  { name: "Hotmart", desc: "Comissões automáticas, afiliados e checkout profissional." },
  { name: "Kiwify", desc: "Alternativa brasileira excelente com ótimas taxas." },
  { name: "Instagram + Reels", desc: "Alcance orgânico poderoso para produtos visuais." },
  { name: "Gumroad", desc: "Ótimo para vender produtos em inglês globalmente." },
];

export const EARNINGS = [
  { level: "🌱 Conservador", time: "1h/dia", total: "R$ 645/mês", lines: ["10 vendas de templates: R$ 470", "5 convites personalizados: R$ 175"] },
  { level: "🚀 Intermediário", time: "2-3h/dia", total: "R$ 2.535/mês", lines: ["30 vendas de templates: R$ 1.410", "15 convites: R$ 525", "3 identidades visuais: R$ 600"] },
  { level: "💎 Avançado", time: "Negócio estruturado", total: "R$ 7.690/mês", lines: ["Produto digital automático: R$ 4.700", "Serviços premium: R$ 2.000", "Assinaturas recorrentes: R$ 990"] },
];

export const MISTAKES = [
  { title: "Querer a perfeição antes de vender", desc: "Lance o produto BOM e melhore com o feedback dos clientes." },
  { title: "Precificar baixo por medo", desc: "Produto barato = cliente desvaloriza. Preço justo = cliente respeita." },
  { title: "Não ter consistência nas redes", desc: "Crie uma rotina de 3 a 5 posts por semana sem falhar." },
  { title: "Tentar vender para todo mundo", desc: "Quanto mais específico for seu nicho, mais você vende." },
  { title: "Desistir cedo demais", desc: "Os resultados grandes chegam no 3° e 4° mês. Persista!" },
];

export const APP_FEATURES = [
  {
    slug: "analisa-mercado",
    icon: "📊",
    title: "Analisa o Mercado",
    desc: "Descobre quais produtos digitais estão mais vendendo agora em tempo real.",
    pro: false,
    long: "A ferramenta de análise de mercado mostra, em tempo real, quais produtos digitais estão bombando nas principais plataformas (Hotmart, Kiwify, Etsy, Gumroad). Você vê tendências de busca, faixa de preço praticada e volume estimado de vendas — tudo para você criar produtos que JÁ têm demanda comprovada, em vez de chutar no escuro.",
    steps: [
      "Acesse a aba e escolha uma categoria (planners, templates, e-books...).",
      "Veja o ranking de produtos mais vendidos da semana.",
      "Confira a faixa de preço ideal e o nível de concorrência.",
      "Use os insights para decidir o que criar primeiro.",
    ],
  },
  {
    slug: "nichos-quentes",
    icon: "🔥",
    title: "Nichos Quentes",
    desc: "Sugere nichos com menor concorrência e maior potencial de lucro.",
    pro: false,
    long: "Nem todo nicho vale a pena. Esta ferramenta cruza demanda x concorrência e te entrega nichos com 'oceano azul' — muita procura e poucos vendedores. Cada nicho vem com um índice de aquecimento, faixa de lucro e tendência de crescimento, pra você entrar no momento certo.",
    steps: [
      "Veja a lista de nichos ordenada por potencial.",
      "Analise o índice de aquecimento e a tendência (+%).",
      "Escolha um nicho alinhado com o que você gosta de criar.",
      "Combine com a IA de ideias para gerar produtos prontos.",
    ],
  },
  {
    slug: "ia-ideias",
    icon: "🤖",
    title: "IA Geradora de Ideias",
    desc: "Gera ideias de produtos automaticamente com inteligência artificial.",
    pro: false,
    long: "Travou na criatividade? A IA gera dezenas de ideias de produtos digitais sob medida para o seu nicho — com nome sugerido, descrição, público-alvo e faixa de preço. É como ter um sócio criativo trabalhando 24h por você.",
    steps: [
      "Digite seu nicho ou interesse.",
      "A IA gera ideias de produtos com nome e preço sugerido.",
      "Salve as favoritas e leve direto para o Canva.",
      "Crie e publique seu produto.",
    ],
  },
  {
    slug: "acompanha-resultados",
    icon: "📈",
    title: "Acompanha Resultados",
    desc: "Monitora suas metas e resultados em tempo real com dashboards visuais.",
    pro: false,
    long: "Acompanhe sua evolução com dashboards claros: meta do mês, total faturado, vendas registradas e progresso visual. Tudo conectado à sua aba 'Minhas vendas', para você saber exatamente onde está e quanto falta para bater sua meta.",
    steps: [
      "Defina sua meta mensal no Dashboard.",
      "Registre suas vendas em 'Minhas vendas'.",
      "Veja o progresso atualizar automaticamente.",
      "Ajuste sua estratégia com base nos números.",
    ],
  },
  {
    slug: "calc-preco",
    icon: "🏷️",
    title: "Calculadora de Preço",
    desc: "Descobre o preço ideal do seu produto digital com base no mercado brasileiro.",
    pro: false,
    long: "Precificar é onde a maioria erra — cobra de menos por medo ou de mais sem perceber. A calculadora analisa seu produto e sugere três faixas (básico, recomendado e premium) com preços realistas para Hotmart, Kiwify e Gumroad, mais uma dica de ancoragem para você vender com mais valor percebido.",
    steps: [
      "Descreva seu produto digital.",
      "A IA sugere 3 faixas de preço para o mercado BR.",
      "Veja a justificativa e a dica de ancoragem.",
      "Use o preço recomendado no seu checkout.",
    ],
  },
  {
    slug: "checklist-lancamento",
    icon: "🚀",
    title: "Checklist de Lançamento",
    desc: "Gera um passo a passo completo para lançar seu produto sem esquecer nada.",
    pro: false,
    long: "Lançar dá frio na barriga e é fácil esquecer etapas. A ferramenta cria um checklist personalizado dividido em três fases — antes, durante e depois do lançamento — com tarefas práticas para você organizar a divulgação, a entrega e o pós-venda do seu produto.",
    steps: [
      "Diga qual produto você vai lançar.",
      "A IA gera um checklist em 3 fases.",
      "Marque cada item conforme avança.",
      "Lance com tudo organizado e sem estresse.",
    ],
  },
  {
    slug: "conecta-compradores",
    icon: "🤝",
    title: "Conecta Compradores",
    desc: "Conecta você com compradores qualificados prontos para comprar.",
    pro: true,
    long: "Recurso PRO. Em vez de esperar o cliente te achar, a ferramenta te conecta com compradores qualificados que já demonstraram interesse no seu tipo de produto — acelerando suas primeiras vendas e reduzindo o tempo até o lucro.",
    steps: [
      "Ative o recurso (disponível no plano PRO).",
      "Configure seu nicho e produto.",
      "Receba contatos de compradores qualificados.",
      "Feche vendas direto pelo seu link de checkout.",
    ],
  },
  {
    slug: "automatiza-processos",
    icon: "⚙️",
    title: "Automatiza Processos",
    desc: "Automatiza parte do processo de criação e entrega dos seus produtos.",
    pro: true,
    long: "Recurso PRO. Automatize tarefas repetitivas: entrega automática do produto após a compra, mensagens de boas-vindas e organização dos pedidos. Você ganha tempo para focar no que importa — criar e vender mais.",
    steps: [
      "Conecte sua plataforma de venda (Kiwify/Hotmart).",
      "Configure a entrega automática do arquivo.",
      "Ative mensagens automáticas para compradores.",
      "Deixe o app cuidar da parte operacional.",
    ],
  },
];

export const HOT_NICHES = [
  { niche: "Planners para concurseiros", heat: 96, profit: "R$ 27–77", trend: "+40%" },
  { niche: "Templates para coaches", heat: 92, profit: "R$ 37–197", trend: "+28%" },
  { niche: "Convites de casamento", heat: 89, profit: "R$ 35–150", trend: "+22%" },
  { niche: "Identidade visual p/ MEI", heat: 87, profit: "R$ 80–500", trend: "+31%" },
  { niche: "E-books fitness", heat: 84, profit: "R$ 27–97", trend: "+18%" },
  { niche: "Slides para professores", heat: 81, profit: "R$ 47–400", trend: "+15%" },
];

export const FAQS = [
  { q: "Preciso saber design para usar?", a: "Não! O Canva é arrasta e solta. Qualquer pessoa aprende em poucas horas e usa nossos passo a passos prontos." },
  { q: "Preciso investir dinheiro para começar?", a: "Não. A versão gratuita do Canva já é poderosa o suficiente para criar e vender seus primeiros produtos." },
  { q: "Como funcionam os 7 dias grátis?", a: "Ao criar sua conta você inicia automaticamente o período de teste de 7 dias. Sem cartão de crédito, cancele quando quiser." },
  { q: "Onde eu vendo meus produtos?", a: "Hotmart, Kiwify, Instagram/Reels e Gumroad. Tudo 100% digital — sem estoque, sem frete." },
  { q: "Quanto posso ganhar?", a: "Depende da sua dedicação. Cenários reais vão de R$ 645/mês (1h/dia) a R$ 7.690/mês com um negócio estruturado." },
  { q: "Como faço o pagamento do plano?", a: "Após o teste, o pagamento é feito de forma segura via Hotmart ou Kiwify, com checkout profissional." },
];

export const MY_SALES = [
  { id: "1", product: "Pacote de Templates para Instagram", value: 97, date: "2026-06-14", platform: "Kiwify", status: "Aprovada" },
  { id: "2", product: "Planner Financeiro Editável", value: 47, date: "2026-06-13", platform: "Hotmart", status: "Aprovada" },
  { id: "3", product: "E-book Como Vender no Canva", value: 67, date: "2026-06-12", platform: "Kiwify", status: "Aprovada" },
  { id: "4", product: "Convite Digital Personalizado", value: 35, date: "2026-06-11", platform: "Hotmart", status: "Pendente" },
  { id: "5", product: "Identidade Visual para MEI", value: 250, date: "2026-06-09", platform: "Kiwify", status: "Aprovada" },
  { id: "6", product: "Pacote de Templates para Instagram", value: 97, date: "2026-06-08", platform: "Kiwify", status: "Aprovada" },
  { id: "7", product: "Planner de Concurseiro", value: 57, date: "2026-06-06", platform: "Hotmart", status: "Reembolsada" },
  { id: "8", product: "Mini Curso Visual de Marketing", value: 197, date: "2026-06-04", platform: "Kiwify", status: "Aprovada" },
];

export type Product = (typeof PRODUCTS)[number];
