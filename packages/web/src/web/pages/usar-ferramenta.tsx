import { useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";

async function fetchMe() {
  const res = await api.me.$get();
  if (!res.ok) return null;
  return res.json();
}

const META: Record<string, { icon: string; title: string; pro: boolean; placeholder: string; label: string }> = {
  "ia-ideias": {
    icon: "💡",
    title: "IA Geradora de Ideias",
    pro: false,
    placeholder: "Ex: organização financeira, casamento, professores, fitness...",
    label: "Qual nicho ou interesse você quer explorar?",
  },
  "calc-preco": {
    icon: "🏷️",
    title: "Calculadora de Preço",
    pro: false,
    placeholder: "Ex: planner financeiro em PDF, pacote de 30 templates de Reels...",
    label: "Qual produto você quer precificar?",
  },
  "checklist-lancamento": {
    icon: "🚀",
    title: "Checklist de Lançamento",
    pro: false,
    placeholder: "Ex: e-book de receitas fit, pacote de convites digitais...",
    label: "Qual produto você vai lançar?",
  },
  "conecta-compradores": {
    icon: "🤝",
    title: "Conecta Compradores",
    pro: true,
    placeholder: "Ex: pacote de templates para Instagram, planner de finanças...",
    label: "Qual produto você quer divulgar?",
  },
  "automatiza-processos": {
    icon: "⚙️",
    title: "Automatiza Processos",
    pro: true,
    placeholder: "Ex: entrega automática do produto, responder DMs, postar nas redes...",
    label: "Qual processo você quer automatizar?",
  },
};

type Idea = { titulo: string; descricao: string; preco: string; publico: string };

export default function UsarFerramenta() {
  const [, params] = useRoute("/ferramenta/:slug/usar");
  const [, navigate] = useLocation();
  const slug = params?.slug ?? "";
  const meta = META[slug];

  const { data: me, isLoading: meLoading } = useQuery({ queryKey: ["me"], queryFn: fetchMe });

  const [input, setInput] = useState("");
  const [audience, setAudience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [conectar, setConectar] = useState<{ canais: string[]; mensagens: string[]; hashtags: string[] } | null>(null);
  const [automatizar, setAutomatizar] = useState<{ passos: string[]; ferramentas: string[] } | null>(null);
  const [preco, setPreco] = useState<{ basico: string; recomendado: string; premium: string; justificativa: string; dica_ancora: string } | null>(null);
  const [checklist, setChecklist] = useState<{ antes: string[]; lancamento: string[]; depois: string[] } | null>(null);

  if (!meta) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl px-5 py-24 text-center">
          <h1 className="text-2xl font-extrabold">Ferramenta não encontrada</h1>
          <Link href="/dashboard" className="mt-4 inline-block text-gold underline">Voltar ao dashboard</Link>
        </div>
      </AppLayout>
    );
  }

  const plan = (me?.profile as { plan?: string } | undefined)?.plan ?? "free";
  const trialActive = (me as { trial?: { active?: boolean } } | null)?.trial?.active ?? false;
  const locked = meta.pro && plan !== "pro" && plan !== "lifetime" && !trialActive;

  // Hard-gate: free users cannot view paid tool — bounce to /precos.
  if (!meLoading && locked) {
    navigate("/precos");
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl px-5 py-24 text-center">
          <div className="text-3xl">🔒</div>
          <h1 className="mt-3 text-2xl font-extrabold">Recurso PRO</h1>
          <p className="mt-2 text-muted">Redirecionando para os planos…</p>
        </div>
      </AppLayout>
    );
  }

  async function run() {
    setError("");
    if (!input.trim()) {
      setError("Escreva algo para começar.");
      return;
    }
    setLoading(true);
    setIdeas([]);
    setConectar(null);
    setAutomatizar(null);
    setPreco(null);
    setChecklist(null);
    try {
      if (slug === "ia-ideias") {
        const res = await api.ai.ideas.$post({ json: { niche: input, audience } });
        const data = await res.json();
        if (!res.ok) throw new Error((data as { message?: string }).message || "Erro");
        setIdeas((data as { ideias: Idea[] }).ideias || []);
      } else if (slug === "conecta-compradores") {
        const res = await api.ai.conectar.$post({ json: { product: input } });
        const data = await res.json();
        if (!res.ok) throw new Error((data as { message?: string }).message || "Erro");
        setConectar(data as { canais: string[]; mensagens: string[]; hashtags: string[] });
      } else if (slug === "automatiza-processos") {
        const res = await api.ai.automatizar.$post({ json: { task: input } });
        const data = await res.json();
        if (!res.ok) throw new Error((data as { message?: string }).message || "Erro");
        setAutomatizar(data as { passos: string[]; ferramentas: string[] });
      } else if (slug === "calc-preco") {
        const res = await api.ai["calc-preco"].$post({ json: { product: input } });
        const data = await res.json();
        if (!res.ok) throw new Error((data as { message?: string }).message || "Erro");
        setPreco(data as { basico: string; recomendado: string; premium: string; justificativa: string; dica_ancora: string });
      } else if (slug === "checklist-lancamento") {
        const res = await api.ai.checklist.$post({ json: { product: input } });
        const data = await res.json();
        if (!res.ok) throw new Error((data as { message?: string }).message || "Erro");
        setChecklist(data as { antes: string[]; lancamento: string[]; depois: string[] });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não consegui gerar agora. Tente de novo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <Link href={`/ferramenta/${slug}`} className="text-sm text-muted hover:text-text">← Voltar</Link>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0d0d0d] border border-line text-3xl">
              {meta.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight">{meta.title}</h1>
                {meta.pro && (
                  <span className="text-[10px] font-bold text-gold border border-gold/40 rounded px-1.5 py-0.5">PRO</span>
                )}
              </div>
              <p className="mt-1 text-muted text-sm">Use a ferramenta agora mesmo ⚡</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 card-surface rounded-3xl p-7">
            <label className="block text-sm font-medium">{meta.label}</label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !loading && run()}
              placeholder={meta.placeholder}
              className="mt-2 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm outline-none focus:border-gold/50"
            />
            {slug === "ia-ideias" && (
              <>
                <label className="mt-4 block text-sm font-medium">Público-alvo (opcional)</label>
                <input
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="Ex: mães empreendedoras, estudantes, pequenos negócios..."
                  className="mt-2 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm outline-none focus:border-gold/50"
                />
              </>
            )}
            {error && <p className="mt-3 text-sm text-danger">{error}</p>}
            <button
              onClick={run}
              disabled={loading}
              className="mt-5 bg-green-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-green transition-all disabled:opacity-60"
            >
              {loading ? "Gerando…" : "Gerar agora ✨"}
            </button>
          </div>
        </Reveal>

        {loading && (
          <div className="mt-8 flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-line border-t-gold animate-spin" />
          </div>
        )}

        {/* IA Ideias results */}
        {ideas.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ideas.map((idea, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div className="card-surface rounded-2xl p-6 h-full">
                  <h3 className="font-bold text-base">{idea.titulo}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{idea.descricao}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-[#0d0d0d] border border-gold/30 text-gold px-3 py-1 font-semibold">{idea.preco}</span>
                    <span className="rounded-full bg-[#0d0d0d] border border-line text-muted px-3 py-1">{idea.publico}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* Conectar results */}
        {conectar && (
          <div className="mt-8 space-y-6">
            <Reveal>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">Onde encontrar compradores</h3>
                <ul className="mt-3 space-y-2">
                  {conectar.canais.map((c, i) => (
                    <li key={i} className="text-sm text-muted flex gap-2"><span className="text-green">•</span>{c}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">Mensagens prontas para copiar</h3>
                <div className="mt-3 space-y-3">
                  {conectar.mensagens.map((m, i) => (
                    <div key={i} className="rounded-xl bg-[#0d0d0d] border border-line p-4 text-sm text-text">{m}</div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">Hashtags</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {conectar.hashtags.map((h, i) => (
                    <span key={i} className="rounded-full bg-[#0d0d0d] border border-gold/30 text-gold px-3 py-1 text-xs font-semibold">{h.startsWith("#") ? h : `#${h}`}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* Automatizar results */}
        {automatizar && (
          <div className="mt-8 space-y-6">
            <Reveal>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">Passo a passo da automação</h3>
                <ol className="mt-4 space-y-4">
                  {automatizar.passos.map((p, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink text-xs font-extrabold">{i + 1}</span>
                      <span className="text-sm text-text leading-relaxed pt-0.5">{p}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">Ferramentas recomendadas</h3>
                <ul className="mt-3 space-y-2">
                  {automatizar.ferramentas.map((f, i) => (
                    <li key={i} className="text-sm text-muted flex gap-2"><span className="text-green">•</span>{f}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        )}

        {/* Calculadora de preço results */}
        {preco && (
          <div className="mt-8 space-y-6">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="card-surface rounded-2xl p-6 text-center">
                  <div className="text-xs uppercase tracking-wide text-muted">Básico</div>
                  <div className="mt-2 text-2xl font-extrabold">{preco.basico}</div>
                </div>
                <div className="card-surface rounded-2xl p-6 text-center border border-green/40 glow-green">
                  <div className="text-xs uppercase tracking-wide text-green font-semibold">Recomendado ⭐</div>
                  <div className="mt-2 text-3xl font-extrabold text-green">{preco.recomendado}</div>
                </div>
                <div className="card-surface rounded-2xl p-6 text-center">
                  <div className="text-xs uppercase tracking-wide text-muted">Premium</div>
                  <div className="mt-2 text-2xl font-extrabold text-gold">{preco.premium}</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="card-surface rounded-2xl p-6">
                <p className="text-sm text-muted leading-relaxed">{preco.justificativa}</p>
                {preco.dica_ancora && (
                  <div className="mt-4 rounded-xl bg-[#0d0d0d] border border-gold/30 p-4">
                    <span className="text-gold font-semibold text-sm">💡 Dica de ancoragem: </span>
                    <span className="text-sm text-text">{preco.dica_ancora}</span>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        )}

        {/* Checklist de lançamento results */}
        {checklist && (
          <div className="mt-8 space-y-6">
            {([
              { key: "antes", title: "✅ Antes do lançamento", items: checklist.antes },
              { key: "lancamento", title: "🚀 No dia do lançamento", items: checklist.lancamento },
              { key: "depois", title: "📈 Depois do lançamento", items: checklist.depois },
            ] as const).map((phase, pi) => (
              <Reveal key={phase.key} delay={pi * 0.05}>
                <div className="card-surface rounded-2xl p-6">
                  <h3 className="font-bold">{phase.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {phase.items.map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm text-text">
                        <span className="mt-0.5 h-4 w-4 shrink-0 rounded border border-green/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
