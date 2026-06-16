// ── Links de checkout externos ──────────────────────────────────────────────
// Cada plano usa um link DIFERENTE (o preço não muda dentro de um mesmo checkout).
// O e-book CANVA CASH já tem checkout próprio na Kiwify.
// PRO e Vitalício: trocar pelos links reais quando a usuária criar os produtos.
export const PAYMENT_URL = "https://pay.kiwify.com.br/2Uo5pOt"; // e-book / compra principal

export const CHECKOUT_LINKS: Record<string, string> = {
  // plano gratuito não tem checkout
  free: "",
  // TODO: substituir pelos links reais de cada plano
  pro: "https://pay.kiwify.com.br/2Uo5pOt", // PRO R$27/mês — trocar
  lifetime: "https://pay.kiwify.com.br/2Uo5pOt", // Vitalício R$197 — trocar
};

/** Retorna o link de checkout do plano (com fallback para o link principal). */
export function checkoutFor(plan: string) {
  return CHECKOUT_LINKS[plan] || PAYMENT_URL;
}

export const PLANS = [
  {
    key: "free",
    name: "Teste Grátis",
    price: "R$ 0",
    period: "7 dias",
    highlight: false,
    cta: "Começar agora",
    features: [
      "Acesso completo por 7 dias",
      "Os 7 produtos + passo a passo",
      "IA geradora de ideias",
      "Dashboard de nichos quentes",
      "Sem cartão de crédito",
    ],
  },
  {
    key: "pro",
    name: "CANVA CASH PRO",
    price: "R$ 27",
    period: "/mês",
    highlight: true,
    cta: "Assinar PRO",
    features: [
      "Tudo do teste grátis",
      "Análise de mercado em tempo real",
      "IA ilimitada de ideias de produtos",
      "Conexão com compradores qualificados",
      "Automação de criação e entrega",
      "Suporte prioritário",
    ],
  },
  {
    key: "lifetime",
    name: "Vitalício",
    price: "R$ 197",
    period: "única vez",
    highlight: false,
    cta: "Garantir vitalício",
    features: [
      "Acesso para sempre",
      "Todas as atualizações futuras",
      "Comunidade exclusiva",
      "Sem mensalidade",
    ],
  },
];

export const NAV_LINKS = [
  { label: "Início", href: "/home" },
  { label: "Produtos", href: "/produtos" },
  { label: "Como Começar", href: "/como-comecar" },
  { label: "Preços", href: "/precos" },
  { label: "FAQ", href: "/faq" },
];
