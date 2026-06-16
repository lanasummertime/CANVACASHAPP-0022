import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";

async function fetchSales() {
  const res = await api.me.sales.$get();
  if (!res.ok) throw new Error("unauthorized");
  return res.json();
}

const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const statusStyle: Record<string, string> = {
  Aprovada: "text-green border-green/40 bg-green/5",
  Pendente: "text-gold border-gold/40 bg-gold/5",
  Reembolsada: "text-danger border-danger/40 bg-danger/5",
};

const PLATFORMS = ["Kiwify", "Hotmart", "Gumroad", "Instagram", "Etsy", "Outro"];
const STATUSES = ["Aprovada", "Pendente", "Reembolsada"];

const today = () => new Date().toISOString().slice(0, 10);

export default function MinhasVendas() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["sales"], queryFn: fetchSales });
  const [showForm, setShowForm] = useState(false);
  const [product, setProduct] = useState("");
  const [value, setValue] = useState<string>("");
  const [date, setDate] = useState(today());
  const [platform, setPlatform] = useState("Kiwify");
  const [status, setStatus] = useState("Aprovada");
  const [err, setErr] = useState("");

  const addSale = useMutation({
    mutationFn: async () => {
      const res = await api.me.sales.$post({
        json: { product, value: Number(value), date, platform, status },
      });
      if (!res.ok) throw new Error("fail");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sales"] });
      setProduct("");
      setValue("");
      setDate(today());
      setPlatform("Kiwify");
      setStatus("Aprovada");
      setShowForm(false);
      setErr("");
    },
    onError: () => setErr("Não foi possível salvar. Tente novamente."),
  });

  const delSale = useMutation({
    mutationFn: async (id: string) => {
      await api.me.sales[":id"].$delete({ param: { id } });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sales"] }),
  });

  function submit() {
    if (!product.trim() || !value || !date) {
      setErr("Preencha produto, valor e data.");
      return;
    }
    addSale.mutate();
  }

  if (isLoading || !data)
    return (
      <AppLayout footer={false}>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
        </div>
      </AppLayout>
    );

  const sales = data.sales;
  const approved = sales.filter((s) => s.status === "Aprovada");
  const total = approved.reduce((acc, s) => acc + s.value, 0);

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">Resultados</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Minhas vendas</h1>
              <p className="mt-1 text-muted text-sm">Registre suas vendas e acompanhe seu lucro.</p>
            </div>
            <button
              onClick={() => setShowForm((s) => !s)}
              className="bg-green-gradient text-ink text-sm font-semibold rounded-xl px-5 py-2.5 hover:glow-green transition-all"
            >
              {showForm ? "Fechar" : "+ Adicionar venda"}
            </button>
          </div>
        </Reveal>

        {/* add form */}
        {showForm && (
          <Reveal>
            <div className="mt-6 card-surface rounded-3xl p-6 sm:p-7">
              <h2 className="font-bold">Nova venda</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="text-xs font-medium text-muted">Produto</span>
                  <input
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    placeholder="Ex: Pacote de Templates para Instagram"
                    className="mt-1.5 w-full rounded-xl border border-line bg-[#0d0d0d] px-4 py-3 text-sm outline-none focus:border-gold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-muted">Valor (R$)</span>
                  <input
                    type="number"
                    min="0"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="97"
                    className="mt-1.5 w-full rounded-xl border border-line bg-[#0d0d0d] px-4 py-3 text-sm outline-none focus:border-gold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-muted">Data</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-[#0d0d0d] px-4 py-3 text-sm outline-none focus:border-gold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-muted">Plataforma</span>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-[#0d0d0d] px-4 py-3 text-sm outline-none focus:border-gold"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-muted">Status</span>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-line bg-[#0d0d0d] px-4 py-3 text-sm outline-none focus:border-gold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
              {err && <p className="mt-3 text-xs text-danger">{err}</p>}
              <div className="mt-5 flex gap-3">
                <button
                  onClick={submit}
                  disabled={addSale.isPending}
                  className="bg-gold-gradient text-ink text-sm font-semibold rounded-xl px-6 py-2.5 hover:glow-gold transition-all disabled:opacity-60"
                >
                  {addSale.isPending ? "Salvando..." : "Salvar venda"}
                </button>
                <button
                  onClick={() => { setShowForm(false); setErr(""); }}
                  className="text-sm font-medium text-muted hover:text-text px-3"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </Reveal>
        )}

        {/* summary */}
        <Reveal delay={0.05}>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card-surface rounded-2xl p-6">
              <p className="text-xs text-muted">Total recebido</p>
              <p className="mt-1 text-2xl font-extrabold text-green">{fmt(total)}</p>
            </div>
            <div className="card-surface rounded-2xl p-6">
              <p className="text-xs text-muted">Vendas aprovadas</p>
              <p className="mt-1 text-2xl font-extrabold text-gold">{approved.length}</p>
            </div>
            <div className="card-surface rounded-2xl p-6">
              <p className="text-xs text-muted">Ticket médio</p>
              <p className="mt-1 text-2xl font-extrabold">{fmt(approved.length ? total / approved.length : 0)}</p>
            </div>
          </div>
        </Reveal>

        {/* empty state */}
        {sales.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="mt-6 card-surface rounded-3xl p-10 text-center">
              <div className="text-4xl">💰</div>
              <h3 className="mt-4 font-bold text-lg">Nenhuma venda ainda</h3>
              <p className="mt-1 text-sm text-muted max-w-sm mx-auto">
                Comece registrando sua primeira venda. Você controla tudo: produto, valor, data e plataforma.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-6 bg-green-gradient text-ink text-sm font-semibold rounded-xl px-6 py-3 hover:glow-green transition-all"
              >
                + Adicionar primeira venda
              </button>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <div className="mt-6 card-surface rounded-3xl overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-3 px-6 py-4 border-b border-line text-[11px] font-semibold uppercase tracking-wider text-faint">
                <div className="col-span-4">Produto</div>
                <div className="col-span-2">Valor</div>
                <div className="col-span-2">Data</div>
                <div className="col-span-2">Plataforma</div>
                <div className="col-span-1 text-right">Status</div>
                <div className="col-span-1" />
              </div>
              <div className="divide-y divide-line">
                {sales.map((s) => (
                  <div key={s.id} className="grid grid-cols-2 sm:grid-cols-12 gap-2 sm:gap-3 px-6 py-4 items-center text-sm">
                    <div className="col-span-2 sm:col-span-4 font-semibold">{s.product}</div>
                    <div className="sm:col-span-2 font-bold text-green">{fmt(s.value)}</div>
                    <div className="sm:col-span-2 text-muted text-xs">
                      {new Date(s.date + "T00:00:00").toLocaleDateString("pt-BR")}
                    </div>
                    <div className="sm:col-span-2 text-muted text-xs">{s.platform}</div>
                    <div className="col-span-1 sm:col-span-1 sm:text-right">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                          statusStyle[s.status] ?? "text-muted border-line"
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>
                    <div className="col-span-1 sm:text-right">
                      <button
                        onClick={() => delSale.mutate(s.id)}
                        title="Excluir"
                        className="text-faint hover:text-danger text-sm transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </AppLayout>
  );
}
