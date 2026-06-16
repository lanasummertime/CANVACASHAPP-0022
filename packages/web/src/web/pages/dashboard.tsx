import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "../components/app-layout";
import { CTAButton } from "../components/button";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";
import { checkoutFor } from "../lib/config";

async function fetchMe() {
  const res = await api.me.$get();
  if (!res.ok) throw new Error("unauthorized");
  return res.json();
}

export default function Dashboard() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["me"], queryFn: fetchMe });
  const [goal, setGoal] = useState<number | "">("");
  const [focus, setFocus] = useState("");

  useEffect(() => {
    if (data?.profile) {
      setGoal(data.profile.monthlyGoal);
      setFocus(data.profile.focusProduct ?? "");
    }
  }, [data]);

  const saveGoals = useMutation({
    mutationFn: async () => {
      const res = await api.me.goals.$post({
        json: { monthlyGoal: Number(goal) || 2000, focusProduct: focus },
      });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["me"] }),
  });

  if (isLoading || !data)
    return (
      <AppLayout footer={false}>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
        </div>
      </AppLayout>
    );

  const { user, trial, hotNiches, appFeatures } = data;
  const plan = (data.profile as { plan?: string }).plan ?? "free";
  const isPro = plan === "pro";
  const trialPct = Math.max(0, Math.min(100, (trial.daysLeft / 7) * 100));

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl px-5 py-12">
        {/* header */}
        <Reveal>
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Dashboard</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">
              Olá, {user.name?.split(" ")[0] || "criador"} 👋
            </h1>
            <p className="mt-1 text-muted text-sm">Bora vender produtos digitais hoje.</p>
          </div>
        </Reveal>

        {/* trial countdown banner (top, highly visible) */}
        {!isPro && trial.active && (
          <Reveal delay={0.05}>
            <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-green/30 bg-[#0d1410] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="text-sm font-semibold text-text">Teste grátis ativo</p>
                  <p className="text-xs text-muted">Acesso completo a todas as ferramentas.</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-extrabold text-green leading-none">{trial.daysLeft}</div>
                <div className="text-[11px] text-faint">{trial.daysLeft === 1 ? "dia restante" : "dias restantes"}</div>
              </div>
            </div>
          </Reveal>
        )}
        {!isPro && !trial.active && (
          <Reveal delay={0.05}>
            <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-danger/30 bg-[#140d0d] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⏳</span>
                <div>
                  <p className="text-sm font-semibold text-text">Seu teste grátis terminou</p>
                  <p className="text-xs text-muted">Assine para liberar todas as ferramentas de novo.</p>
                </div>
              </div>
              <Link href="/precos" className="shrink-0 rounded-lg bg-gold-gradient px-4 py-2 text-xs font-bold text-ink">Ver planos</Link>
            </div>
          </Reveal>
        )}

        {/* ===== MAIN CONTENT (top) ===== */}

        {/* hot niches + goal */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="card-surface rounded-3xl p-7 h-full">
              <div className="flex items-center justify-between">
                <h2 className="font-bold">🔥 Nichos quentes agora</h2>
                <span className="text-[11px] text-faint">atualizado em tempo real</span>
              </div>
              <div className="mt-5 space-y-3">
                {hotNiches.map((n) => (
                  <div key={n.niche} className="rounded-2xl bg-[#0d0d0d] border border-line p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold">{n.niche}</span>
                      <span className="text-xs font-bold text-green">{n.trend}</span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-3">
                      <div className="flex-1 h-1.5 rounded-full bg-[#1c1c1c] overflow-hidden">
                        <div className="h-full bg-gold-gradient rounded-full" style={{ width: `${n.heat}%` }} />
                      </div>
                      <span className="text-[11px] text-muted whitespace-nowrap">{n.profit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="card-surface rounded-3xl p-7 h-full">
              <h2 className="font-bold">🎯 Sua meta</h2>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-muted">Meta mensal (R$)</label>
                  <input
                    type="number"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value === "" ? "" : Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm focus:border-gold/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Produto foco</label>
                  <input
                    type="text"
                    value={focus}
                    placeholder="Ex: Planners para concurseiros"
                    onChange={(e) => setFocus(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm placeholder:text-faint focus:border-gold/50 focus:outline-none"
                  />
                </div>
                <CTAButton type="button" onClick={() => saveGoals.mutate()} variant="green" className="w-full">
                  {saveGoals.isPending ? "Salvando..." : saveGoals.isSuccess ? "Salvo ✓" : "Salvar meta"}
                </CTAButton>
              </div>
            </div>
          </Reveal>
        </div>

        {/* app features */}
        <Reveal delay={0.2}>
          <div className="mt-10">
            <h2 className="font-bold">⚙️ Ferramentas do app</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {appFeatures.map((f) => (
                <Link
                  key={f.title}
                  href={`/ferramenta/${(f as { slug?: string }).slug ?? ""}`}
                  className="group relative block card-surface rounded-2xl p-6 hover:border-green/30 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="text-2xl">{f.icon}</div>
                    {(f as { pro?: boolean }).pro && (
                      <span className="text-[9px] font-bold text-gold border border-gold/40 rounded px-1.5 py-0.5">PRO</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-bold text-sm">{f.title}</h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">{f.desc}</p>
                  <span className="mt-3 inline-block text-[11px] font-semibold text-green opacity-0 group-hover:opacity-100 transition-opacity">
                    Ver como funciona →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        {/* quick links */}
        <Reveal delay={0.25}>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <QuickLink href="/produtos" emoji="🛍️" title="Os 7 produtos" desc="Ver catálogo e passo a passo" />
            <QuickLink href="/minhas-vendas" emoji="💰" title="Minhas vendas" desc="Acompanhe seus resultados" />
            <QuickLink href="/como-comecar" emoji="🚀" title="Como começar" desc="Faça sua primeira venda" />
          </div>
        </Reveal>

        {/* ===== SECONDARY / UPGRADE (bottom) ===== */}
        <Reveal delay={0.3}>
          <div
            className={`mt-12 rounded-3xl p-7 ${
              trial.active ? "bg-[#141414] border border-green/25" : "bg-[#141414] border border-danger/30"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-text">
                  {isPro ? "💎 Você é PRO" : trial.active ? "⚡ Seu teste grátis está ativo" : "Seu teste grátis terminou"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {isPro
                    ? "Acesso completo a todos os recursos liberado."
                    : trial.active
                    ? `Faltam ${trial.daysLeft} ${trial.daysLeft === 1 ? "dia" : "dias"} de acesso completo.`
                    : "Assine para continuar acelerando seus ganhos."}
                </p>
              </div>
              {!isPro && (
                <div className="sm:text-right">
                  <div className="text-3xl font-extrabold text-green">{trial.daysLeft}</div>
                  <div className="text-xs text-faint">dias restantes</div>
                </div>
              )}
            </div>
            {!isPro && (
              <>
                <div className="mt-5 h-2 w-full rounded-full bg-[#0d0d0d] overflow-hidden">
                  <div className="h-full bg-green-gradient rounded-full transition-all" style={{ width: `${trialPct}%` }} />
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <CTAButton href={checkoutFor("pro")} external variant="gold">
                    Assinar PRO
                  </CTAButton>
                  <Link href="/precos" className="inline-flex items-center text-sm font-medium text-muted hover:text-text">
                    Ver planos →
                  </Link>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </AppLayout>
  );
}

function QuickLink({ href, emoji, title, desc }: { href: string; emoji: string; title: string; desc: string }) {
  return (
    <Link href={href} className="card-surface rounded-2xl p-5 flex items-center gap-4 hover:border-gold/30 transition-colors group">
      <span className="text-2xl">{emoji}</span>
      <div className="flex-1">
        <div className="font-semibold text-sm group-hover:text-gold transition-colors">{title}</div>
        <div className="text-xs text-muted">{desc}</div>
      </div>
      <span className="text-gold transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}
