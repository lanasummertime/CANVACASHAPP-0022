import { useQuery } from "@tanstack/react-query";
import { Link, useRoute, useLocation } from "wouter";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { CTAButton } from "../components/button";
import { api } from "../lib/api";
import { checkoutFor } from "../lib/config";

type Feature = {
  slug: string;
  icon: string;
  title: string;
  desc: string;
  pro: boolean;
  long: string;
  steps: string[];
};

async function fetchContent() {
  const res = await api.content.$get();
  if (!res.ok) throw new Error("fail");
  return res.json();
}

async function fetchMe() {
  const res = await api.me.$get();
  if (!res.ok) return null;
  return res.json();
}

export default function Ferramenta() {
  const [, params] = useRoute("/ferramenta/:slug");
  const [, navigate] = useLocation();
  const slug = params?.slug;
  const { data, isLoading } = useQuery({ queryKey: ["content"], queryFn: fetchContent });
  const { data: me } = useQuery({ queryKey: ["me"], queryFn: fetchMe });

  if (isLoading || !data)
    return (
      <AppLayout footer={false}>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
        </div>
      </AppLayout>
    );

  const features = (data.appFeatures ?? []) as Feature[];
  const feature = features.find((f) => f.slug === slug);

  if (!feature)
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl px-5 py-24 text-center">
          <h1 className="text-2xl font-extrabold">Ferramenta não encontrada</h1>
          <Link href="/dashboard" className="mt-4 inline-block text-gold underline">
            Voltar ao dashboard
          </Link>
        </div>
      </AppLayout>
    );

  const plan = (me?.profile as { plan?: string } | undefined)?.plan ?? "free";
  const trialActive = (me as { trial?: { active?: boolean } } | null)?.trial?.active ?? false;
  const locked = feature.pro && plan !== "pro" && plan !== "lifetime" && !trialActive;
  const isAITool = ["ia-ideias", "conecta-compradores", "automatiza-processos"].includes(feature.slug);

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <Link href="/dashboard" className="text-sm text-muted hover:text-text">← Voltar</Link>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0d0d0d] border border-line text-3xl">
              {feature.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight">{feature.title}</h1>
                {feature.pro && (
                  <span className="text-[10px] font-bold text-gold border border-gold/40 rounded px-1.5 py-0.5">PRO</span>
                )}
              </div>
              <p className="mt-1 text-muted text-sm">{feature.desc}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 card-surface rounded-3xl p-7">
            <h2 className="font-bold">O que faz</h2>
            <p className="mt-3 text-sm text-muted leading-relaxed">{feature.long}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 card-surface rounded-3xl p-7">
            <h2 className="font-bold">Como usar — passo a passo</h2>
            <ol className="mt-5 space-y-4">
              {feature.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink text-xs font-extrabold">
                    {i + 1}
                  </span>
                  <span className="text-sm text-text leading-relaxed pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {locked ? (
          <Reveal delay={0.15}>
            <div className="mt-6 rounded-3xl p-7 bg-[#141414] border border-gold/30 text-center">
              <div className="text-3xl">🔒</div>
              <h3 className="mt-3 font-bold text-lg">Recurso disponível no plano PRO</h3>
              <p className="mt-1 text-sm text-muted max-w-md mx-auto">
                Desbloqueie {feature.title.toLowerCase()} e todos os recursos avançados assinando o CANVA CASH PRO.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <CTAButton href={checkoutFor("pro")} external variant="gold">
                  Assinar PRO
                </CTAButton>
                <Link href="/precos" className="inline-flex items-center text-sm font-medium text-muted hover:text-text">
                  Ver todos os planos →
                </Link>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.15}>
            <div className="mt-6 flex flex-wrap gap-3">
              {isAITool ? (
                <Link
                  href={`/ferramenta/${feature.slug}/usar`}
                  className="bg-green-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-green transition-all"
                >
                  Usar agora ⚡
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="bg-green-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-green transition-all"
                >
                  Usar agora no dashboard
                </Link>
              )}
              <Link href="/como-comecar" className="inline-flex items-center text-sm font-medium text-muted hover:text-text px-2">
                Ver como começar →
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </AppLayout>
  );
}
