import { useState } from "react";
import { Layout } from "../components/layout";
import { Section, SectionHead, Eyebrow } from "../components/section";
import { Reveal } from "../components/reveal";
import { CTAButton } from "../components/button";

export default function Sobre() {
  const [sent, setSent] = useState(false);

  return (
    <Layout>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <Reveal>
            <div>
              <Eyebrow>Sobre</Eyebrow>
              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Transformamos o Canva em uma máquina de fazer dinheiro
              </h1>
              <p className="mt-5 text-muted leading-relaxed">
                O CANVA CASH APP nasceu do e-book{" "}
                <span className="text-text font-semibold">
                  "7 Produtos Digitais Para Criar Hoje e Vender Amanhã"
                </span>
                . Nossa missão é simples: provar que qualquer pessoa — mesmo sem experiência em
                design — pode criar produtos digitais incríveis e começar a vender ainda essa semana.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Sem faculdade cara, sem capital inicial, sem estoque. Só vontade de agir e o passo a
                passo certo nas mãos.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { v: "7", l: "Produtos prontos" },
                  { v: "+250k", l: "Templates no Canva" },
                  { v: "7 dias", l: "Grátis para testar" },
                ].map((s) => (
                  <div key={s.l} className="card-surface rounded-2xl p-4 text-center">
                    <div className="text-2xl font-extrabold text-gradient-gold">{s.v}</div>
                    <div className="mt-1 text-[11px] text-muted">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-surface rounded-3xl p-8">
              <h2 className="text-xl font-bold">Fale com a gente</h2>
              <p className="mt-2 text-sm text-muted">
                Dúvidas, parcerias ou suporte? Envie sua mensagem.
              </p>
              {sent ? (
                <div className="mt-6 rounded-2xl bg-green/10 border border-green/20 p-6 text-center">
                  <p className="text-green font-semibold">Mensagem enviada! 🎉</p>
                  <p className="mt-1 text-sm text-muted">Responderemos em breve.</p>
                </div>
              ) : (
                <form
                  className="mt-6 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <Field label="Nome" type="text" placeholder="Seu nome" />
                  <Field label="E-mail" type="email" placeholder="voce@email.com" />
                  <div>
                    <label className="text-xs font-semibold text-muted">Mensagem</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Como podemos ajudar?"
                      className="mt-1.5 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm text-text placeholder:text-faint focus:border-gold/50 focus:outline-none resize-none"
                    />
                  </div>
                  <CTAButton type="submit" variant="green" className="w-full">
                    Enviar mensagem
                  </CTAButton>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Section>
    </Layout>
  );
}

function Field({ label, type, placeholder }: { label: string; type: string; placeholder: string }) {
  return (
    <div>
      <label className="text-xs font-semibold text-muted">{label}</label>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm text-text placeholder:text-faint focus:border-gold/50 focus:outline-none"
      />
    </div>
  );
}
