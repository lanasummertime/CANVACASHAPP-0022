import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Layout } from "../components/layout";
import { Section } from "../components/section";
import { Reveal } from "../components/reveal";
import { CTAButton } from "../components/button";
import { api } from "../lib/api";

async function fetchProduct(slug: string) {
  const res = await api.products[":slug"].$get({ param: { slug } });
  if (!res.ok) throw new Error("not found");
  return res.json();
}

export default function Produto() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => fetchProduct(slug),
  });

  if (isLoading)
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
        </div>
      </Layout>
    );

  if (isError || !data)
    return (
      <Layout>
        <Section>
          <div className="text-center">
            <p className="text-muted">Produto não encontrado.</p>
            <Link href="/produtos" className="mt-4 inline-block text-gold underline">
              Voltar para produtos
            </Link>
          </div>
        </Section>
      </Layout>
    );

  const p = data.product;

  return (
    <Layout>
      <Section>
        <Link href="/produtos" className="text-sm text-muted hover:text-gold">
          ← Todos os produtos
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 items-start">
          <Reveal>
            <div className="relative card-surface rounded-3xl p-10 overflow-hidden">
              <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-gold/15 blur-[90px]" />
              <div className="relative">
                <span className="text-xs font-bold text-faint">
                  PRODUTO #{String(p.num).padStart(2, "0")}
                </span>
                <div className="mt-6 text-6xl">{p.icon}</div>
                <div className="mt-8 inline-flex flex-col gap-1 rounded-2xl bg-green/10 border border-green/20 px-5 py-4">
                  <span className="text-xs uppercase tracking-widest text-green/80">Lucro médio</span>
                  <span className="text-xl font-extrabold text-green">{p.profitLabel}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {p.name}
              </h1>
              <p className="mt-5 text-muted leading-relaxed">{p.desc}</p>

              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Passo a passo
                </h3>
                <ol className="mt-4 space-y-3">
                  {p.steps.map((s, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <span className="shrink-0 h-7 w-7 rounded-lg bg-gold-gradient text-ink text-sm font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-sm text-text leading-relaxed pt-0.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 rounded-2xl border border-gold/25 bg-gold/5 p-5">
                <p className="text-sm text-text leading-relaxed">
                  <span className="text-gold font-semibold">⭐ Dica de ouro:</span> {p.tip}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <CTAButton href={`/criar/${p.slug}`} variant="green" className="px-7 py-3.5">
                  Criar este produto agora
                </CTAButton>
                <CTAButton href="/como-comecar" variant="ghost">
                  Como começar a vender
                </CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </Layout>
  );
}
