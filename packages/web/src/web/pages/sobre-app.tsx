import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { AppLayout } from "../components/app-layout";
import { CTAButton } from "../components/button";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";
import { PAYMENT_URL } from "../lib/config";

async function fetchContent() {
  const res = await api.content.$get();
  if (!res.ok) throw new Error("erro");
  return res.json();
}

export default function SobreApp() {
  const { data } = useQuery({ queryKey: ["content"], queryFn: fetchContent });

  const features = data?.appFeatures ?? [];
  const products = data?.products ?? [];

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <Reveal>
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Sobre</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Mais sobre o app & e-book</h1>
            <p className="mt-1 text-muted text-sm">
              Tudo o que você precisa para criar e vender produtos digitais no Canva.
            </p>
          </div>
        </Reveal>

        {/* what is it */}
        <Reveal delay={0.05}>
          <div className="mt-8 card-surface rounded-3xl p-7">
            <h2 className="font-bold text-lg">📘 O que é o CANVA CASH</h2>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              CANVA CASH é um e-book + aplicativo que te ensina a transformar o Canva em uma máquina de renda
              digital. Você aprende os <strong className="text-text">7 produtos digitais</strong> mais lucrativos
              para criar do zero — mesmo sem saber design — e usa o app para descobrir nichos quentes,
              gerar ideias com IA e acompanhar seus resultados.
            </p>
          </div>
        </Reveal>

        {/* the 7 products */}
        <Reveal delay={0.1}>
          <div className="mt-6 card-surface rounded-3xl p-7">
            <h2 className="font-bold text-lg">💡 Os 7 produtos do e-book</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {products.map((p, i) => (
                <Link
                  key={p.slug}
                  href={`/produto/${p.slug}`}
                  className="flex items-start gap-3 rounded-2xl bg-[#0d0d0d] border border-line p-4 hover:border-gold/40 transition-colors"
                >
                  <span className="text-gold font-extrabold">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold">{p.title}</p>
                    {"profit" in p && <p className="text-xs text-green mt-0.5">{(p as { profit?: string }).profit}</p>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        {/* app features */}
        <Reveal delay={0.15}>
          <div className="mt-6 card-surface rounded-3xl p-7">
            <h2 className="font-bold text-lg">⚙️ O que o app faz por você</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="rounded-2xl bg-[#0d0d0d] border border-line p-4">
                  <div className="text-2xl">{f.icon}</div>
                  <h3 className="mt-2 font-bold text-sm">{f.title}</h3>
                  <p className="mt-1 text-xs text-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* cta */}
        <Reveal delay={0.2}>
          <div className="mt-8 rounded-3xl border border-gold/25 bg-[#141414] p-7 text-center">
            <h2 className="text-xl font-extrabold">Pronto para acelerar?</h2>
            <p className="mt-2 text-sm text-muted">Libere todos os recursos PRO e comece a vender hoje.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <CTAButton href={PAYMENT_URL} external variant="gold">
                Assinar PRO
              </CTAButton>
              <Link href="/produtos" className="inline-flex items-center text-sm font-medium text-muted hover:text-text self-center">
                Ver os produtos →
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </AppLayout>
  );
}
