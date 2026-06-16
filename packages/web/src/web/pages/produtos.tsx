import { useQuery } from "@tanstack/react-query";
import { Layout } from "../components/layout";
import { Section, SectionHead } from "../components/section";
import { Reveal } from "../components/reveal";
import { ProductCard } from "../components/product-card";
import { CTAButton } from "../components/button";
import { api } from "../lib/api";

async function fetchProducts() {
  const res = await api.products.$get();
  return res.json();
}

export default function Produtos() {
  const { data } = useQuery({ queryKey: ["products"], queryFn: fetchProducts });
  const products = data?.products ?? [];

  return (
    <Layout>
      <Section>
        <SectionHead
          eyebrow="Catálogo"
          title={<>Os 7 produtos digitais para criar e vender</>}
          subtitle="Do produto mais simples ao mais sofisticado — todos criados no Canva e entregues 100% digitalmente."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 rounded-3xl card-surface p-10 text-center">
            <h3 className="text-2xl font-extrabold">Pronto para começar?</h3>
            <p className="mt-3 text-muted">Teste o app completo grátis por 7 dias.</p>
            <div className="mt-6 flex justify-center">
              <CTAButton href="/cadastro" variant="green" className="px-8 py-4">
                🚀 Começar agora
              </CTAButton>
            </div>
          </div>
        </Reveal>
      </Section>
    </Layout>
  );
}
