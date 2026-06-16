import { useState } from "react";
import { Layout } from "../components/layout";
import { Section, SectionHead } from "../components/section";
import { Reveal } from "../components/reveal";
import { CTAButton } from "../components/button";
import { FAQS } from "../../api/content";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card-surface rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-sm sm:text-base">{q}</span>
        <span
          className={`shrink-0 text-gold text-xl transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm text-muted leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <Layout>
      <Section>
        <SectionHead
          eyebrow="Dúvidas frequentes"
          title={<>Perguntas que todo mundo faz</>}
          subtitle="Tudo o que você precisa saber antes de começar."
        />
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <FaqItem q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <CTAButton href="/cadastro" variant="green" className="px-8 py-4">
            🚀 Ainda tenho dúvidas? Testar grátis
          </CTAButton>
        </div>
      </Section>
    </Layout>
  );
}
