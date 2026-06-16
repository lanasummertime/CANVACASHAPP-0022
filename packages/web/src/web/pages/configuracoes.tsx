import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "../components/app-layout";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";
import { applyTheme, getStoredTheme, type Theme } from "../lib/theme";

async function fetchMe() {
  const res = await api.me.$get();
  if (!res.ok) throw new Error("unauthorized");
  return res.json();
}

const OPTIONS: { value: Theme; label: string; desc: string; icon: string }[] = [
  { value: "dark", label: "Escuro", desc: "Visual padrão dourado no preto", icon: "🌙" },
  { value: "light", label: "Claro", desc: "Fundo branco, ideal de dia", icon: "☀️" },
  { value: "auto", label: "Automático", desc: "Acompanha o sistema", icon: "🖥️" },
];

export default function Configuracoes() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["me"], queryFn: fetchMe });
  const [theme, setTheme] = useState<Theme>(getStoredTheme());

  useEffect(() => {
    const t = (data?.profile as { theme?: Theme } | undefined)?.theme;
    if (t) setTheme(t);
  }, [data]);

  const saveTheme = useMutation({
    mutationFn: async (t: Theme) => {
      const res = await api.me.theme.$post({ json: { theme: t } });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["me"] }),
  });

  function choose(t: Theme) {
    setTheme(t);
    applyTheme(t);
    saveTheme.mutate(t);
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">App</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Configurações</h1>
            <p className="mt-1 text-muted text-sm">Personalize a aparência do aplicativo.</p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 card-surface rounded-3xl p-7">
            <h2 className="font-bold">Tema</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {OPTIONS.map((o) => (
                <button
                  key={o.value}
                  onClick={() => choose(o.value)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    theme === o.value
                      ? "border-gold bg-[#0d0d0d] glow-gold"
                      : "border-line bg-[#0d0d0d] hover:border-gold/40"
                  }`}
                >
                  <div className="text-2xl">{o.icon}</div>
                  <div className="mt-3 font-bold text-sm">{o.label}</div>
                  <div className="mt-1 text-xs text-muted">{o.desc}</div>
                  {theme === o.value && <div className="mt-3 text-[11px] font-semibold text-gold">● Ativo</div>}
                </button>
              ))}
            </div>
            {saveTheme.isSuccess && <p className="mt-4 text-xs text-green">Preferência salva ✓</p>}
          </div>
        </Reveal>
      </div>
    </AppLayout>
  );
}
