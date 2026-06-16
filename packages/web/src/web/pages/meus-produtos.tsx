import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";

type Blueprint = {
  nome: string;
  subtitulo: string;
  estrutura: string[];
  passos: string[];
  preco: string;
  canva_busca: string[];
  dica: string;
};
type SavedProduct = {
  id: string;
  productSlug: string | null;
  theme: string;
  audience: string | null;
  data: Blueprint;
  createdAt: number;
};

async function fetchProducts() {
  const res = await api.me.products.$get();
  if (!res.ok) return { products: [] as SavedProduct[] };
  return res.json() as Promise<{ products: SavedProduct[] }>;
}

export default function MeusProdutos() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["my-products"], queryFn: fetchProducts });

  const del = useMutation({
    mutationFn: async (id: string) => {
      await api.me.products[":id"].$delete({ param: { id } });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["my-products"] }),
  });

  const products = data?.products ?? [];

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-gold font-semibold">Estúdio</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Meus produtos 🎨</h1>
          <p className="mt-1 text-muted text-sm">Os blueprints que você criou ficam salvos aqui.</p>
        </Reveal>

        {isLoading ? (
          <div className="mt-12 flex justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-line border-t-gold animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <Reveal delay={0.05}>
            <div className="mt-10 card-surface rounded-3xl p-10 text-center">
              <div className="text-4xl">📦</div>
              <h2 className="mt-4 text-xl font-bold">Nenhum produto salvo ainda</h2>
              <p className="mt-2 text-muted text-sm">Crie um produto no estúdio e salve para acessar depois.</p>
              <Link href="/produtos" className="mt-5 inline-block bg-green-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-green transition-all">
                Criar meu primeiro produto ✨
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="mt-8 space-y-5">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.04}>
                <div className="card-surface rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg">{p.data.nome}</h3>
                      <p className="mt-1 text-sm text-muted">{p.data.subtitulo}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        {p.data.preco && (
                          <span className="rounded-full bg-[#0d0d0d] border border-gold/30 text-gold px-3 py-1 font-semibold">{p.data.preco}</span>
                        )}
                        <span className="rounded-full bg-[#0d0d0d] border border-line text-muted px-3 py-1">Tema: {p.theme}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => del.mutate(p.id)}
                      className="text-muted hover:text-danger text-sm shrink-0"
                      title="Excluir"
                    >
                      🗑️
                    </button>
                  </div>

                  <details className="mt-4 group">
                    <summary className="cursor-pointer text-sm text-gold font-medium select-none">Ver detalhes ▾</summary>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Estrutura</p>
                        <ul className="mt-2 space-y-1">
                          {p.data.estrutura?.map((s, j) => (
                            <li key={j} className="text-sm text-muted flex gap-2"><span className="text-green">•</span>{s}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Passo a passo</p>
                        <ol className="mt-2 space-y-2">
                          {p.data.passos?.map((s, j) => (
                            <li key={j} className="text-sm text-text flex gap-3">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink text-[10px] font-extrabold">{j + 1}</span>
                              {s}
                            </li>
                          ))}
                        </ol>
                      </div>
                      {p.data.canva_busca?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {p.data.canva_busca.map((t, j) => (
                            <a
                              key={j}
                              href={`https://www.canva.com/templates/?query=${encodeURIComponent(t)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full bg-[#0d0d0d] border border-line hover:border-gold/40 text-text px-3 py-1.5 text-xs"
                            >
                              {t} ↗
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
