import { motion } from "motion/react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components/layout";
import { CTAButton } from "../components/button";
import { Section, SectionHead, Eyebrow } from "../components/section";
import { Reveal } from "../components/reveal";
import { ProductCard } from "../components/product-card";
import { api } from "../lib/api";
import { WHY_CANVA, APP_FEATURES, EARNINGS } from "../../api/content";

async function fetchContent() {
  const res = await api.content.$get();
  return res.json();
}

export default function Home() {
  const { data } = useQuery({ queryKey: ["content"], queryFn: fetchContent });
  const products = data?.products ?? [];

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/4 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[130px]" />
          <div className="absolute top-40 right-0 h-[360px] w-[360px] rounded-full bg-green/10 blur-[130px]" />
        </div>
        <div className="absolute inset-0 grain opacity-50" />
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <Eyebrow>O guia + app que transforma o Canva em renda</Eyebrow>
            <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Crie produtos digitais hoje e{" "}
              <span className="text-gradient-gold">venda amanhã.</span>
            </h1>
            <p className="mt-6 text-lg text-muted leading-relaxed max-w-2xl">
              7 produtos digitais que qualquer pessoa cria no Canva — mesmo sem experiência em
              design — e vende todos os meses. Sem estoque, sem frete, sem complicação.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CTAButton href="/cadastro" variant="green" className="px-8 py-4">
                🚀 Começar 7 dias grátis
              </CTAButton>
              <CTAButton href="/produtos" variant="ghost">
                Ver os 7 produtos
              </CTAButton>
            </div>
          </motion.div>

          {/* stat strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { v: "+40%/ano", l: "Crescimento do mercado digital BR" },
              { v: "100%", l: "Margem de lucro (sem estoque)" },
              { v: "R$ 7.690", l: "Potencial mensal estruturado" },
              { v: "7 dias", l: "Grátis para testar tudo" },
            ].map((s) => (
              <div key={s.l} className="card-surface rounded-2xl p-5">
                <div className="text-2xl font-extrabold text-gradient-gold">{s.v}</div>
                <div className="mt-1 text-xs text-muted leading-snug">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CANVA */}
      <Section>
        <SectionHead
          eyebrow="Por que o Canva"
          title={<>A maior oportunidade do momento</>}
          subtitle="O mercado de produtos digitais no Brasil já movimenta bilhões. O Canva é sua porta de entrada."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CANVA.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05}>
              <div className="card-surface rounded-2xl p-6 h-full hover:border-gold/30 transition-colors">
                <div className="text-2xl">{w.icon}</div>
                <h3 className="mt-4 font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PRODUCTS */}
      <Section className="bg-[#0d0d0d] border-y border-line">
        <SectionHead
          eyebrow="Os 7 produtos"
          title={<>Do mais simples ao mais lucrativo</>}
          subtitle="Cada produto pode ser criado do zero no Canva e vendido imediatamente."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CTAButton href="/produtos" variant="gold">
            Ver todos os 7 produtos →
          </CTAButton>
        </div>
      </Section>

      {/* EARNINGS */}
      <Section>
        <SectionHead
          eyebrow="Simulação real"
          title={<>Quanto você pode ganhar</>}
          subtitle="Estes números são reais. A diferença entre quem consegue e quem não é uma só: AÇÃO."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {EARNINGS.map((e, i) => (
            <Reveal key={e.level} delay={i * 0.08}>
              <div
                className={`rounded-2xl p-7 h-full ${
                  i === 2 ? "bg-gold-gradient text-ink" : "card-surface"
                }`}
              >
                <div className="text-sm font-semibold">{e.level}</div>
                <div className={`text-xs ${i === 2 ? "text-ink/70" : "text-faint"}`}>{e.time}</div>
                <div className={`mt-5 text-3xl font-extrabold ${i === 2 ? "text-ink" : "text-green"}`}>
                  {e.total}
                </div>
                <ul className={`mt-5 space-y-2 text-sm ${i === 2 ? "text-ink/80" : "text-muted"}`}>
                  {e.lines.map((l) => (
                    <li key={l} className="flex gap-2">
                      <span>•</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* APP BONUS */}
      <Section className="bg-[#0d0d0d] border-y border-line">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-green bg-green/10 border border-green/20 rounded-full px-4 py-1.5">
            ⚡ Bônus exclusivo
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
            O app que <span className="text-gradient-gold">acelera seus ganhos</span>
          </h2>
          <p className="mt-4 text-muted">
            Acesso gratuito por 7 dias. Tudo o que você precisa para vender mais rápido.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {APP_FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="card-surface rounded-2xl p-6 h-full hover:border-green/30 transition-colors">
                <div className="text-2xl">{f.icon}</div>
                <h3 className="mt-4 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl card-surface p-10 sm:p-14 text-center">
            <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/15 blur-[100px]" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                O sucesso é uma escolha.{" "}
                <span className="text-gradient-gold">Você já escolheu certo.</span>
              </h2>
              <p className="mt-4 text-muted max-w-xl mx-auto">
                Cada dia sem usar o app é um dia de dinheiro deixado na mesa. Comece agora.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <CTAButton href="/cadastro" variant="green" className="px-8 py-4">
                  🚀 Quero meu acesso grátis de 7 dias
                </CTAButton>
                <CTAButton href="/precos" variant="ghost">
                  Ver planos
                </CTAButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </Layout>
  );
}
