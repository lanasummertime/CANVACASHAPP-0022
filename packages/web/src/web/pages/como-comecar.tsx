import { Layout } from "../components/layout";
import { Section, SectionHead, Eyebrow } from "../components/section";
import { Reveal } from "../components/reveal";
import { CTAButton } from "../components/button";
import { HOW_STEPS, SELL_PLATFORMS, MISTAKES } from "../../api/content";

export default function ComoComecar() {
  return (
    <Layout>
      <Section>
        <SectionHead
          eyebrow="Passo a passo"
          title={<>Como começar a vender esta semana</>}
          subtitle="Não espere o momento perfeito. Comece com um único produto, crie com qualidade máxima e foque toda sua energia em vender."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_STEPS.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.06}>
              <div className="card-surface rounded-2xl p-6 h-full">
                <div className="h-9 w-9 rounded-lg bg-gold-gradient text-ink font-extrabold flex items-center justify-center">
                  {s.num}
                </div>
                <h3 className="mt-4 font-bold text-sm">{s.title}</h3>
                <p className="mt-2 text-xs text-muted leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-[#0d0d0d] border-y border-line">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Onde vender</Eyebrow>
            <h2 className="mt-3 text-2xl font-extrabold">Plataformas para vender</h2>
            <div className="mt-6 space-y-4">
              {SELL_PLATFORMS.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.05}>
                  <div className="card-surface rounded-2xl p-5 hover:border-green/30 transition-colors">
                    <h3 className="font-bold text-green">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Evite estes erros</Eyebrow>
            <h2 className="mt-3 text-2xl font-extrabold">Os 5 erros que impedem você de ganhar</h2>
            <div className="mt-6 space-y-4">
              {MISTAKES.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.05}>
                  <div className="flex gap-4 card-surface rounded-2xl p-5">
                    <span className="text-danger text-lg">✕</span>
                    <div>
                      <h3 className="font-bold text-sm">{m.title}</h3>
                      <p className="mt-1 text-sm text-muted leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Reveal>
          <div className="rounded-3xl card-surface p-10 text-center">
            <h3 className="text-2xl font-extrabold">A chave é começar. AÇÃO.</h3>
            <p className="mt-3 text-muted max-w-lg mx-auto">
              Os resultados grandes chegam no 3° e 4° mês. Persista e use o app para acelerar.
            </p>
            <div className="mt-6 flex justify-center">
              <CTAButton href="/cadastro" variant="green" className="px-8 py-4">
                🚀 Começar meus 7 dias grátis
              </CTAButton>
            </div>
          </div>
        </Reveal>
      </Section>
    </Layout>
  );
}
