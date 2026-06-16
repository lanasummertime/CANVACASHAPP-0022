import { Layout } from "../components/layout";
import { Section, SectionHead } from "../components/section";
import { Reveal } from "../components/reveal";
import { CTAButton } from "../components/button";
import { PLANS, checkoutFor } from "../lib/config";

export default function Precos() {
  return (
    <Layout>
      <Section>
        <SectionHead
          eyebrow="Planos"
          title={<>Escolha como acelerar seus ganhos</>}
          subtitle="Comece grátis por 7 dias. Pague só quando quiser continuar — checkout seguro via Hotmart/Kiwify."
        />
        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <div
                className={`relative rounded-3xl p-8 h-full flex flex-col ${
                  plan.highlight
                    ? "bg-[#141414] border-2 border-gold glow-gold"
                    : "card-surface"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-gradient text-ink text-[11px] font-bold uppercase tracking-wider rounded-full px-4 py-1">
                    Mais popular
                  </span>
                )}
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-gradient-gold">{plan.price}</span>
                  <span className="text-sm text-muted mb-1">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-muted">
                      <span className="text-green">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  {plan.name === "Teste Grátis" ? (
                    <CTAButton href="/cadastro" variant="green" className="w-full">
                      {plan.cta}
                    </CTAButton>
                  ) : (
                    <CTAButton
                      href={checkoutFor((plan as { key?: string }).key ?? "")}
                      external
                      variant={plan.highlight ? "gold" : "ghost"}
                      className="w-full"
                    >
                      {plan.cta}
                    </CTAButton>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-faint">
          Pagamento processado de forma segura via Hotmart / Kiwify. Cancele quando quiser.
        </p>
      </Section>
    </Layout>
  );
}
