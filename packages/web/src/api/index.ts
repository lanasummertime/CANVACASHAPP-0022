import { Hono } from "hono";
import { cors } from "hono/cors";
import { eq, and, gte } from "drizzle-orm";
import { auth } from "./auth";
import { db } from "./database";
import { userProfile, passwordOtp, sale, savedProduct } from "./database/schema";
import { desc } from "drizzle-orm";
import { user as authUser } from "./database/auth-schema";
import { authMiddleware, requireAuth } from "./middleware/auth";
import { generateText } from "ai";
import { gateway } from "./agent/gateway";
import dedent from "dedent";
import { presignPut, presignGet } from "./lib/s3";
import { sendEmail, otpEmailHtml, trialEndedEmailHtml, trialReminderEmailHtml } from "./services/email";
import { checkoutFor } from "../web/lib/config";
import {
  PRODUCTS,
  WHY_CANVA,
  HOW_STEPS,
  SELL_PLATFORMS,
  EARNINGS,
  MISTAKES,
  APP_FEATURES,
  HOT_NICHES,
  FAQS,
} from "./content";

type User = typeof auth.$Infer.Session.user | null;
type Session = typeof auth.$Infer.Session.session | null;

const TRIAL_DAYS = 7;

// Criadora / administradores — acesso vitalício, nunca expira, vê painel admin.
const ADMIN_EMAILS = ["analicemarcelino000@gmail.com"];
function isAdminEmail(email?: string | null) {
  return !!email && ADMIN_EMAILS.includes(email.toLowerCase());
}
/** Admin e planos pagos têm acesso total às ferramentas. */
function hasFullAccess(profile: typeof userProfile.$inferSelect) {
  if (profile.plan === "admin" || profile.plan === "pro" || profile.plan === "lifetime") return true;
  return trialInfo(profile).active;
}

async function ensureProfile(userId: string, email?: string | null) {
  let [profile] = await db.select().from(userProfile).where(eq(userProfile.userId, userId));
  if (!profile) {
    const now = new Date();
    [profile] = await db
      .insert(userProfile)
      .values({
        id: crypto.randomUUID(),
        userId,
        trialStartedAt: now,
        monthlyGoal: 2000,
        theme: "dark",
        plan: isAdminEmail(email) ? "admin" : "free",
        createdAt: now,
      })
      .returning();
  }
  // Garante que a criadora seja sempre admin, mesmo se o banco mudar.
  if (isAdminEmail(email) && profile.plan !== "admin") {
    [profile] = await db
      .update(userProfile)
      .set({ plan: "admin" })
      .where(eq(userProfile.id, profile.id))
      .returning();
  }
  return profile;
}

function trialInfo(profile: typeof userProfile.$inferSelect) {
  // Admin/pagos nunca expiram.
  if (profile.plan === "admin" || profile.plan === "lifetime") {
    return { endsAt: null, daysLeft: 9999, active: true };
  }
  const trialEnds = new Date(profile.trialStartedAt.getTime() + TRIAL_DAYS * 86400000);
  const daysLeft = Math.max(0, Math.ceil((trialEnds.getTime() - Date.now()) / 86400000));
  return { endsAt: trialEnds.toISOString(), daysLeft, active: daysLeft > 0 };
}

// Trial e-mails (lazy, sent on /me access). Each sends only once.
//  - reminder: 1 day before the trial ends
//  - ended: when the trial has expired
async function maybeSendTrialEmails(
  profile: typeof userProfile.$inferSelect,
  email: string,
  name: string,
) {
  if (profile.plan !== "free") return;
  const trial = trialInfo(profile);

  // Reminder — exactly 1 day left (trial still active).
  if (trial.active && trial.daysLeft <= 1 && !profile.trialReminderSent) {
    await db
      .update(userProfile)
      .set({ trialReminderSent: true })
      .where(eq(userProfile.id, profile.id));
    void sendEmail({
      to: email,
      subject: "⏰ Falta 1 dia do seu teste grátis no CANVA CASH",
      html: trialReminderEmailHtml(name, checkoutFor("pro"), checkoutFor("lifetime")),
    }).catch((e) => console.error("[trial-reminder]", e));
  }

  // Ended — trial expired.
  if (!trial.active && !profile.trialEmailSent) {
    await db
      .update(userProfile)
      .set({ trialEmailSent: true })
      .where(eq(userProfile.id, profile.id));
    void sendEmail({
      to: email,
      subject: "Seus 7 dias grátis no CANVA CASH acabaram ⏳",
      html: trialEndedEmailHtml(name, checkoutFor("pro"), checkoutFor("lifetime")),
    }).catch((e) => console.error("[trial-email]", e));
  }
}

async function withAvatar(profile: typeof userProfile.$inferSelect) {
  let avatarUrl: string | null = null;
  if (profile.avatarUrl) {
    try {
      avatarUrl = await presignGet(profile.avatarUrl);
    } catch {
      avatarUrl = null;
    }
  }
  return { ...profile, avatarUrlSigned: avatarUrl };
}

const app = new Hono<{ Variables: { user: User; session: Session } }>()
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true, exposeHeaders: ["set-auth-token"] }))
  .on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw))
  .basePath("api")
  .use("*", authMiddleware)
  .get("/health", (c) => c.json({ status: "ok" }, 200))

  // ---- Public content ----
  .get("/content", (c) =>
    c.json(
      {
        products: PRODUCTS,
        whyCanva: WHY_CANVA,
        howSteps: HOW_STEPS,
        sellPlatforms: SELL_PLATFORMS,
        earnings: EARNINGS,
        mistakes: MISTAKES,
        appFeatures: APP_FEATURES,
        faqs: FAQS,
      },
      200,
    ),
  )
  .get("/products", (c) => c.json({ products: PRODUCTS }, 200))
  .get("/products/:slug", (c) => {
    const product = PRODUCTS.find((p) => p.slug === c.req.param("slug"));
    if (!product) return c.json({ message: "Produto não encontrado" }, 404);
    return c.json({ product }, 200);
  })

  // ---- Protected: dashboard ----
  .get("/me", requireAuth, async (c) => {
    const user = c.get("user")!;
    const profile = await ensureProfile(user.id, user.email);
    await maybeSendTrialEmails(profile, user.email, user.name ?? "");
    return c.json(
      {
        user: { id: user.id, name: user.name, email: user.email },
        profile: await withAvatar(profile),
        trial: trialInfo(profile),
        hotNiches: HOT_NICHES,
        appFeatures: APP_FEATURES,
      },
      200,
    );
  })
  .post("/me/goals", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json<{ monthlyGoal?: number; focusProduct?: string }>();
    await ensureProfile(user.id, user.email);
    const [profile] = await db
      .update(userProfile)
      .set({
        monthlyGoal: body.monthlyGoal ?? undefined,
        focusProduct: body.focusProduct ?? undefined,
      })
      .where(eq(userProfile.userId, user.id))
      .returning();
    return c.json({ profile: await withAvatar(profile) }, 200);
  })

  // ---- Profile ----
  .post("/me/profile", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json<{
      name?: string;
      phone?: string;
      bankName?: string;
      bankAgency?: string;
      bankAccount?: string;
      pixKey?: string;
    }>();
    await ensureProfile(user.id, user.email);
    if (body.name && body.name.trim()) {
      await db.update(authUser).set({ name: body.name.trim() }).where(eq(authUser.id, user.id));
    }
    const [profile] = await db
      .update(userProfile)
      .set({
        phone: body.phone ?? undefined,
        bankName: body.bankName ?? undefined,
        bankAgency: body.bankAgency ?? undefined,
        bankAccount: body.bankAccount ?? undefined,
        pixKey: body.pixKey ?? undefined,
      })
      .where(eq(userProfile.userId, user.id))
      .returning();
    return c.json({ profile: await withAvatar(profile), name: body.name?.trim() ?? user.name }, 200);
  })
  .post("/me/theme", requireAuth, async (c) => {
    const user = c.get("user")!;
    const { theme } = await c.req.json<{ theme: string }>();
    const valid = ["dark", "light", "auto"].includes(theme) ? theme : "dark";
    await ensureProfile(user.id, user.email);
    const [profile] = await db
      .update(userProfile)
      .set({ theme: valid })
      .where(eq(userProfile.userId, user.id))
      .returning();
    return c.json({ theme: profile.theme }, 200);
  })

  // ---- Avatar upload ----
  .post("/me/avatar/presign", requireAuth, async (c) => {
    const user = c.get("user")!;
    const { contentType } = await c.req.json<{ contentType: string }>();
    const ext = contentType.split("/")[1]?.replace(/[^a-z0-9]/gi, "") || "png";
    const key = `avatars/${user.id}/${Date.now()}.${ext}`;
    const url = await presignPut(key, contentType);
    return c.json({ url, key }, 200);
  })
  .post("/me/avatar", requireAuth, async (c) => {
    const user = c.get("user")!;
    const { key } = await c.req.json<{ key: string }>();
    await ensureProfile(user.id, user.email);
    const [profile] = await db
      .update(userProfile)
      .set({ avatarUrl: key })
      .where(eq(userProfile.userId, user.id))
      .returning();
    return c.json({ profile: await withAvatar(profile) }, 200);
  })

  // ---- Password change with OTP ----
  .post("/me/password/request", requireAuth, async (c) => {
    const user = c.get("user")!;
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const now = new Date();
    await db.delete(passwordOtp).where(eq(passwordOtp.userId, user.id));
    await db.insert(passwordOtp).values({
      id: crypto.randomUUID(),
      userId: user.id,
      email: user.email,
      code,
      expiresAt: new Date(now.getTime() + 10 * 60000),
      createdAt: now,
    });
    await sendEmail({
      to: user.email,
      subject: "Seu código de verificação — CANVA CASH APP",
      html: otpEmailHtml(user.name ?? "", code),
    });
    return c.json({ sent: true, email: user.email }, 200);
  })
  .post("/me/password/confirm", requireAuth, async (c) => {
    const user = c.get("user")!;
    const { code, newPassword } = await c.req.json<{ code: string; newPassword: string }>();
    if (!newPassword || newPassword.length < 8)
      return c.json({ message: "A nova senha precisa ter ao menos 8 caracteres." }, 400);
    const [otp] = await db
      .select()
      .from(passwordOtp)
      .where(and(eq(passwordOtp.userId, user.id), gte(passwordOtp.expiresAt, new Date())));
    if (!otp || otp.code !== code)
      return c.json({ message: "Código inválido ou expirado." }, 400);
    const ctx = await auth.$context;
    const hash = await ctx.password.hash(newPassword);
    await ctx.internalAdapter.updatePassword(user.id, hash);
    await db.delete(passwordOtp).where(eq(passwordOtp.userId, user.id));
    return c.json({ success: true }, 200);
  })

  // ---- My sales (user-managed CRUD, starts empty) ----
  .get("/me/sales", requireAuth, async (c) => {
    const user = c.get("user")!;
    const sales = await db
      .select()
      .from(sale)
      .where(eq(sale.userId, user.id))
      .orderBy(desc(sale.date), desc(sale.createdAt));
    return c.json({ sales }, 200);
  })
  .post("/me/sales", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json<{
      product: string;
      value: number;
      date: string;
      platform: string;
      status?: string;
    }>();
    if (!body.product?.trim() || !body.date || body.value == null) {
      return c.json({ message: "Preencha produto, valor e data." }, 400);
    }
    const [created] = await db
      .insert(sale)
      .values({
        id: crypto.randomUUID(),
        userId: user.id,
        product: body.product.trim(),
        value: Math.round(Number(body.value)) || 0,
        date: body.date,
        platform: body.platform || "Outro",
        status: body.status || "Aprovada",
        createdAt: new Date(),
      })
      .returning();
    return c.json({ sale: created }, 201);
  })
  .delete("/me/sales/:id", requireAuth, async (c) => {
    const user = c.get("user")!;
    const id = c.req.param("id");
    await db.delete(sale).where(and(eq(sale.id, id), eq(sale.userId, user.id)));
    return c.json({ success: true }, 200);
  })

  // ---- Plan / upgrade gate ----
  .post("/me/plan", requireAuth, async (c) => {
    const user = c.get("user")!;
    const { plan } = await c.req.json<{ plan: string }>();
    const valid = plan === "pro" || plan === "lifetime" ? plan : "free";
    await ensureProfile(user.id, user.email);
    const [profile] = await db
      .update(userProfile)
      .set({ plan: valid })
      .where(eq(userProfile.userId, user.id))
      .returning();
    return c.json({ plan: profile.plan }, 200);
  })

  // ---- IA Geradora de Ideias (FREE) ----
  .post("/ai/ideas", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const body = await c.req.json<{ niche?: string; audience?: string }>();
    const niche = (body.niche || "").trim();
    if (!niche) return c.json({ message: "Diga um nicho ou interesse." }, 400);
    const audience = (body.audience || "").trim();

    const prompt = dedent`
      Você é um especialista em produtos digitais feitos no Canva para vender no Brasil
      (Hotmart, Kiwify, Instagram, Gumroad). Gere exatamente 6 ideias de produtos digitais
      lucrativos para o nicho abaixo.

      Nicho/interesse: ${niche}
      ${audience ? `Público-alvo: ${audience}` : ""}

      Para CADA ideia retorne um objeto com:
      - "titulo": nome curto e chamativo do produto
      - "descricao": 1 frase explicando o que é e por que vende
      - "preco": faixa de preço sugerida em reais (ex: "R$ 27 a R$ 97")
      - "publico": para quem é

      Responda APENAS com um JSON válido no formato:
      {"ideias":[{"titulo":"","descricao":"","preco":"","publico":""}]}
      Sem texto fora do JSON. Em português do Brasil.
    `;

    try {
      const { text } = await generateText({
        model: gateway("anthropic/claude-haiku-4.5"),
        prompt,
      });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : { ideias: [] };
      return c.json({ ideias: parsed.ideias ?? [] }, 200);
    } catch (e) {
      return c.json({ message: "Não consegui gerar ideias agora. Tente de novo." }, 500);
    }
  })

  // ---- PRO feature usage (hard-gated server-side) ----
  .post("/ai/conectar", requireAuth, async (c) => {
    const user = c.get("user")!;
    const profile = await ensureProfile(user.id, user.email);
    if (!hasFullAccess(profile))
      return c.json({ message: "Recurso PRO. Faça upgrade para usar.", locked: true }, 403);
    const body = await c.req.json<{ product?: string }>();
    const product = (body.product || "").trim();
    if (!product) return c.json({ message: "Diga qual produto você quer divulgar." }, 400);
    const prompt = dedent`
      Você ajuda criadores a CONECTAR-SE COM COMPRADORES de produtos digitais no Brasil.
      Para o produto "${product}", gere um plano prático com:
      - "canais": lista de 4 lugares/plataformas onde encontrar compradores
      - "mensagens": 3 modelos curtos de mensagem/legenda prontos para copiar e colar
      - "hashtags": 8 hashtags relevantes
      Responda APENAS JSON: {"canais":[],"mensagens":[],"hashtags":[]}. Português BR.
    `;
    try {
      const { text } = await generateText({
        model: gateway("anthropic/claude-haiku-4.5"),
        prompt,
      });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      return c.json(
        { canais: parsed.canais ?? [], mensagens: parsed.mensagens ?? [], hashtags: parsed.hashtags ?? [] },
        200,
      );
    } catch {
      return c.json({ message: "Erro ao gerar. Tente novamente." }, 500);
    }
  })
  .post("/ai/automatizar", requireAuth, async (c) => {
    const user = c.get("user")!;
    const profile = await ensureProfile(user.id, user.email);
    if (!hasFullAccess(profile))
      return c.json({ message: "Recurso PRO. Faça upgrade para usar.", locked: true }, 403);
    const body = await c.req.json<{ task?: string }>();
    const task = (body.task || "").trim();
    if (!task) return c.json({ message: "Diga qual processo você quer automatizar." }, 400);
    const prompt = dedent`
      Você ajuda criadores de produtos digitais no Brasil a AUTOMATIZAR seus processos.
      Para a tarefa "${task}", gere:
      - "passos": passo a passo (5 itens) para automatizar com ferramentas gratuitas/baratas
      - "ferramentas": 4 ferramentas recomendadas com 1 frase de uso cada
      Responda APENAS JSON: {"passos":[],"ferramentas":[]}. Português BR.
    `;
    try {
      const { text } = await generateText({
        model: gateway("anthropic/claude-haiku-4.5"),
        prompt,
      });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      return c.json({ passos: parsed.passos ?? [], ferramentas: parsed.ferramentas ?? [] }, 200);
    } catch {
      return c.json({ message: "Erro ao gerar. Tente novamente." }, 500);
    }
  })

  // ---- Estúdio de criação de produto (free durante e após o trial) ----
  .post("/ai/criar-produto", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const body = await c.req.json<{ productSlug?: string; theme?: string; audience?: string }>();
    const productSlug = (body.productSlug || "").trim();
    const theme = (body.theme || "").trim();
    if (!theme) return c.json({ message: "Diga o tema/assunto do seu produto." }, 400);
    const product = PRODUCTS.find((p) => p.slug === productSlug);
    const audience = (body.audience || "").trim();

    const prompt = dedent`
      Você é um especialista em criar produtos digitais no Canva para vender no Brasil.
      O usuário vai criar este tipo de produto: "${product?.name ?? (productSlug || "produto digital")}".
      Tema/assunto escolhido pelo usuário: ${theme}
      ${audience ? `Público-alvo: ${audience}` : ""}

      Crie um BLUEPRINT completo e prático para a pessoa criar esse produto AGORA no Canva.
      Retorne um JSON com:
      - "nome": um nome comercial chamativo para o produto
      - "subtitulo": uma frase de venda curta
      - "estrutura": lista de 5 a 8 itens descrevendo as páginas/seções que o produto deve ter
      - "passos": lista de 5 passos práticos de como montar no Canva (objetivos e diretos)
      - "preco": faixa de preço sugerida em reais (ex: "R$ 27 a R$ 97")
      - "canva_busca": 3 termos para buscar templates no Canva
      - "dica": 1 dica de ouro para vender mais

      Responda APENAS JSON válido nesse formato. Português do Brasil.
    `;

    try {
      const { text } = await generateText({
        model: gateway("anthropic/claude-haiku-4.5"),
        prompt,
      });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      return c.json(
        {
          nome: parsed.nome ?? "",
          subtitulo: parsed.subtitulo ?? "",
          estrutura: parsed.estrutura ?? [],
          passos: parsed.passos ?? [],
          preco: parsed.preco ?? "",
          canva_busca: parsed.canva_busca ?? [],
          dica: parsed.dica ?? "",
        },
        200,
      );
    } catch {
      return c.json({ message: "Não consegui gerar agora. Tente de novo." }, 500);
    }
  })

  // ---- Meus produtos (blueprints salvos) ----
  .get("/me/products", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const rows = await db
      .select()
      .from(savedProduct)
      .where(eq(savedProduct.userId, user.id))
      .orderBy(desc(savedProduct.createdAt));
    return c.json(
      {
        products: rows.map((r) => ({
          id: r.id,
          productSlug: r.productSlug,
          theme: r.theme,
          audience: r.audience,
          data: JSON.parse(r.data),
          createdAt: r.createdAt,
        })),
      },
      200,
    );
  })
  .post("/me/products", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const body = await c.req.json<{ productSlug?: string; theme?: string; audience?: string; data?: unknown }>();
    if (!body.theme?.trim() || !body.data) return c.json({ message: "Dados incompletos." }, 400);
    const [row] = await db
      .insert(savedProduct)
      .values({
        id: crypto.randomUUID(),
        userId: user.id,
        productSlug: body.productSlug ?? null,
        theme: body.theme,
        audience: body.audience ?? null,
        data: JSON.stringify(body.data),
        createdAt: new Date(),
      })
      .returning();
    return c.json({ id: row.id }, 201);
  })
  .delete("/me/products/:id", requireAuth, async (c) => {
    const user = c.get("user")!;
    await db
      .delete(savedProduct)
      .where(and(eq(savedProduct.id, c.req.param("id")), eq(savedProduct.userId, user.id)));
    return c.json({ ok: true }, 200);
  })

  // ---- Calculadora de preço (IA) ----
  .post("/ai/calc-preco", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const body = await c.req.json<{ product?: string; niche?: string; effort?: string }>();
    const product = (body.product || "").trim();
    if (!product) return c.json({ message: "Diga qual é o produto." }, 400);
    const prompt = dedent`
      Você é especialista em precificação de produtos digitais no Brasil (Hotmart, Kiwify, Gumroad).
      Produto: "${product}". ${body.niche ? `Nicho: ${body.niche}.` : ""} ${body.effort ? `Esforço/complexidade: ${body.effort}.` : ""}
      Sugira preços realistas para o mercado brasileiro. Retorne APENAS JSON:
      {"basico":"R$ X","recomendado":"R$ Y","premium":"R$ Z","justificativa":"1 frase","dica_ancora":"1 dica de ancoragem de preço"}
      Português BR.
    `;
    try {
      const { text } = await generateText({ model: gateway("anthropic/claude-haiku-4.5"), prompt });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      return c.json(parsed, 200);
    } catch {
      return c.json({ message: "Erro ao calcular. Tente de novo." }, 500);
    }
  })

  // ---- Checklist de lançamento (IA) ----
  .post("/ai/checklist", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const body = await c.req.json<{ product?: string; platform?: string }>();
    const product = (body.product || "").trim();
    if (!product) return c.json({ message: "Diga qual produto vai lançar." }, 400);
    const prompt = dedent`
      Você ajuda criadores a LANÇAR produtos digitais no Brasil.
      Produto: "${product}". ${body.platform ? `Plataforma de venda: ${body.platform}.` : ""}
      Crie um checklist de lançamento dividido em fases. Retorne APENAS JSON:
      {"antes":["item",...],"lancamento":["item",...],"depois":["item",...]}
      Cada lista com 4 a 6 itens curtos e práticos. Português BR.
    `;
    try {
      const { text } = await generateText({ model: gateway("anthropic/claude-haiku-4.5"), prompt });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      return c.json(
        { antes: parsed.antes ?? [], lancamento: parsed.lancamento ?? [], depois: parsed.depois ?? [] },
        200,
      );
    } catch {
      return c.json({ message: "Erro ao gerar. Tente de novo." }, 500);
    }
  })

  // ---- Ideias de capa/thumbnail (IA, texto) ----
  .post("/ai/capa", requireAuth, async (c) => {
    const user = c.get("user")!;
    await ensureProfile(user.id, user.email);
    const body = await c.req.json<{ product?: string }>();
    const product = (body.product || "").trim();
    if (!product) return c.json({ message: "Diga qual é o produto." }, 400);
    const prompt = dedent`
      Você é designer de capas/thumbnails de produtos digitais no Canva.
      Para o produto "${product}", descreva 3 ideias de capa que VENDEM. Retorne APENAS JSON:
      {"ideias":[{"titulo":"texto principal sugerido para a capa","cores":"paleta sugerida","layout":"como organizar","fonte":"estilo de fonte"}]}
      3 ideias. Português BR.
    `;
    try {
      const { text } = await generateText({ model: gateway("anthropic/claude-haiku-4.5"), prompt });
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : { ideias: [] };
      return c.json({ ideias: parsed.ideias ?? [] }, 200);
    } catch {
      return c.json({ message: "Erro ao gerar. Tente de novo." }, 500);
    }
  })

  // ---- Painel admin (só criadora/admin) ----
  .get("/admin/stats", requireAuth, async (c) => {
    const user = c.get("user")!;
    const profile = await ensureProfile(user.id, user.email);
    if (profile.plan !== "admin") return c.json({ message: "Acesso restrito." }, 403);

    const profiles = await db.select().from(userProfile);
    const sales = await db.select().from(sale);
    const products = await db.select().from(savedProduct);

    let inTrial = 0;
    let paying = 0;
    let freeExpired = 0;
    for (const p of profiles) {
      if (p.plan === "pro" || p.plan === "lifetime") paying++;
      else if (p.plan === "free") {
        trialInfo(p).active ? inTrial++ : freeExpired++;
      }
    }
    const totalSalesValue = sales
      .filter((s) => s.status === "Aprovada")
      .reduce((acc, s) => acc + s.value, 0);

    return c.json(
      {
        totalUsers: profiles.length,
        inTrial,
        paying,
        freeExpired,
        admins: profiles.filter((p) => p.plan === "admin").length,
        salesCount: sales.length,
        salesApproved: sales.filter((s) => s.status === "Aprovada").length,
        totalSalesValue,
        productsCreated: products.length,
      },
      200,
    );
  });

export type AppType = typeof app;
export default app;
