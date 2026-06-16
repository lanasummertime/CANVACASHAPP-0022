import { useState } from "react";
import { Link, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";

async function fetchProduct(slug: string) {
  const res = await api.products[":slug"].$get({ param: { slug } });
  if (!res.ok) return null;
  return res.json();
}

type Blueprint = {
  nome: string;
  subtitulo: string;
  estrutura: string[];
  passos: string[];
  preco: string;
  canva_busca: string[];
  dica: string;
};

export default function CriarProduto() {
  const [, params] = useRoute("/criar/:slug");
  const slug = params?.slug ?? "";

  const { data } = useQuery({ queryKey: ["product", slug], queryFn: () => fetchProduct(slug) });
  const product = (data as { product?: { name: string; icon: string; profitLabel: string } } | null)?.product;

  const [theme, setTheme] = useState("");
  const [audience, setAudience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bp, setBp] = useState<Blueprint | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!bp) return;
    setSaving(true);
    try {
      await api.me.products.$post({ json: { productSlug: slug, theme, audience, data: bp } });
      setSaved(true);
    } catch {
      /* ignore */
    } finally {
      setSaving(false);
    }
  }

  async function run() {
    setError("");
    if (!theme.trim()) {
      setError("Diga o tema do seu produto para começar.");
      return;
    }
    setLoading(true);
    setBp(null);
    setSaved(false);
    try {
      const res = await api.ai["criar-produto"].$post({
        json: { productSlug: slug, theme, audience },
      });
      const d = await res.json();
      if (!res.ok) throw new Error((d as { message?: string }).message || "Erro");
      setBp(d as Blueprint);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não consegui gerar agora. Tente de novo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <Link href={`/produto/${slug}`} className="text-sm text-muted hover:text-text">← Voltar ao produto</Link>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0d0d0d] border border-line text-3xl">
              {product?.icon ?? "🎨"}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Estúdio de criação</h1>
              <p className="mt-1 text-muted text-sm">
                {product ? `Vamos criar: ${product.name}` : "Crie seu produto digital com a ajuda da IA"}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 card-surface rounded-3xl p-7">
            <label className="block text-sm font-medium">Qual o tema ou assunto do seu produto?</label>
            <input
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !loading && run()}
              placeholder="Ex: finanças para casais, receitas fitness, agenda para concurseiros..."
              className="mt-2 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm outline-none focus:border-gold/50"
            />
            <label className="mt-4 block text-sm font-medium">Para quem é? (opcional)</label>
            <input
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="Ex: mães empreendedoras, estudantes, pequenos negócios..."
              className="mt-2 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm outline-none focus:border-gold/50"
            />
            {error && <p className="mt-3 text-sm text-danger">{error}</p>}
            <button
              onClick={run}
              disabled={loading}
              className="mt-5 bg-green-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-green transition-all disabled:opacity-60"
            >
              {loading ? "Criando seu produto…" : "Criar meu produto ✨"}
            </button>
          </div>
        </Reveal>

        {loading && (
          <div className="mt-8 flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-line border-t-gold animate-spin" />
          </div>
        )}

        {bp && (
          <div className="mt-8 space-y-6">
            <Reveal>
              <div className="card-surface rounded-3xl p-7 text-center">
                <p className="text-xs uppercase tracking-widest text-gold font-semibold">Seu produto</p>
                <h2 className="mt-2 text-2xl font-extrabold">{bp.nome}</h2>
                <p className="mt-2 text-muted">{bp.subtitulo}</p>
                {bp.preco && (
                  <span className="mt-4 inline-block rounded-full bg-[#0d0d0d] border border-gold/30 text-gold px-4 py-1.5 text-sm font-semibold">
                    Venda por {bp.preco}
                  </span>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">📐 Estrutura do produto</h3>
                <ul className="mt-3 space-y-2">
                  {bp.estrutura.map((s, i) => (
                    <li key={i} className="text-sm text-muted flex gap-2"><span className="text-green">•</span>{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-bold">🛠️ Passo a passo no Canva</h3>
                <ol className="mt-4 space-y-4">
                  {bp.passos.map((p, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink text-xs font-extrabold">{i + 1}</span>
                      <span className="text-sm text-text leading-relaxed pt-0.5">{p}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {bp.canva_busca?.length > 0 && (
              <Reveal delay={0.15}>
                <div className="card-surface rounded-2xl p-6">
                  <h3 className="font-bold">🔎 Busque estes templates no Canva</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {bp.canva_busca.map((t, i) => (
                      <a
                        key={i}
                        href={`https://www.canva.com/templates/?query=${encodeURIComponent(t)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#0d0d0d] border border-line hover:border-gold/40 text-text px-3 py-1.5 text-xs"
                      >
                        {t} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {bp.dica && (
              <Reveal delay={0.2}>
                <div className="rounded-2xl border border-gold/25 bg-gold/5 p-5">
                  <p className="text-sm text-text leading-relaxed">
                    <span className="text-gold font-semibold">⭐ Dica de ouro:</span> {bp.dica}
                  </p>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.25}>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.canva.com/templates/?query=${encodeURIComponent(bp.canva_busca?.[0] || theme)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-gold transition-all"
                >
                  Abrir templates no Canva ↗
                </a>
                <a
                  href="https://www.canva.com/create/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-line text-text text-sm font-semibold rounded-xl px-6 py-3 hover:border-gold/40 transition-all"
                >
                  Começar do zero (em branco) ↗
                </a>
                <button
                  onClick={save}
                  disabled={saving || saved}
                  className="border border-green/40 text-green text-sm font-semibold rounded-xl px-6 py-3 hover:bg-green/10 transition-all disabled:opacity-60"
                >
                  {saved ? "Salvo ✓" : saving ? "Salvando…" : "💾 Salvar produto"}
                </button>
                <button
                  onClick={run}
                  className="border border-line text-text text-sm font-semibold rounded-xl px-6 py-3 hover:border-gold/40 transition-all"
                >
                  Gerar outra versão 🔁
                </button>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
