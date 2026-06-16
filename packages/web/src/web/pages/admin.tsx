import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";

async function fetchStats() {
  const res = await api.admin.stats.$get();
  if (res.status === 403) throw new Error("forbidden");
  if (!res.ok) throw new Error("error");
  return res.json();
}

function brl(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Admin() {
  const { data, isLoading, isError } = useQuery({ queryKey: ["admin-stats"], queryFn: fetchStats, retry: false });

  if (isLoading)
    return (
      <AppLayout>
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
        </div>
      </AppLayout>
    );

  if (isError)
    return (
      <AppLayout>
        <div className="mx-auto max-w-xl px-5 py-24 text-center">
          <div className="text-3xl">🔒</div>
          <h1 className="mt-3 text-2xl font-extrabold">Acesso restrito</h1>
          <p className="mt-2 text-muted">Esta área é só para a criadora do app.</p>
          <Link href="/dashboard" className="mt-4 inline-block text-gold underline">Voltar ao dashboard</Link>
        </div>
      </AppLayout>
    );

  const s = data!;
  const cards = [
    { label: "Total de usuários", value: s.totalUsers, icon: "👥" },
    { label: "Em teste grátis", value: s.inTrial, icon: "⏳" },
    { label: "Pagantes (PRO/Vitalício)", value: s.paying, icon: "💎" },
    { label: "Grátis (trial expirado)", value: s.freeExpired, icon: "🆓" },
    { label: "Produtos criados", value: s.productsCreated, icon: "🎨" },
    { label: "Vendas registradas", value: s.salesCount, icon: "🧾" },
  ];

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl px-5 py-12">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-gold font-semibold">Painel da criadora</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Visão geral 📊</h1>
          <p className="mt-1 text-muted text-sm">Acompanhe o crescimento do CANVA CASH.</p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <div key={c.label} className="card-surface rounded-2xl p-6">
                <div className="text-2xl">{c.icon}</div>
                <div className="mt-3 text-3xl font-extrabold">{c.value}</div>
                <div className="mt-1 text-sm text-muted">{c.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="card-surface rounded-2xl p-6 border border-green/25">
              <div className="text-sm text-muted">Faturamento registrado (vendas aprovadas)</div>
              <div className="mt-2 text-3xl font-extrabold text-green">{brl(s.totalSalesValue)}</div>
              <div className="mt-1 text-xs text-muted">{s.salesApproved} vendas aprovadas</div>
            </div>
            <div className="card-surface rounded-2xl p-6 border border-gold/25">
              <div className="text-sm text-muted">Taxa de conversão (pagantes / total)</div>
              <div className="mt-2 text-3xl font-extrabold text-gold">
                {s.totalUsers > 0 ? Math.round((s.paying / s.totalUsers) * 100) : 0}%
              </div>
              <div className="mt-1 text-xs text-muted">{s.paying} de {s.totalUsers} usuários</div>
            </div>
          </div>
        </Reveal>
      </div>
    </AppLayout>
  );
}
