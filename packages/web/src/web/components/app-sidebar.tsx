import { useState } from "react";
import { Link, useLocation } from "wouter";
import { authClient, clearToken } from "../lib/auth";

const ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/perfil", label: "Perfil", icon: "👤" },
  { href: "/minhas-vendas", label: "Minhas vendas", icon: "💰" },
  { href: "/sobre-app", label: "Mais sobre o app", icon: "📘" },
  { href: "/faq", label: "Perguntas / Dúvidas", icon: "❓" },
  { href: "/configuracoes", label: "Configurações", icon: "⚙️" },
];

export function AppSidebar() {
  const [open, setOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { data: session } = authClient.useSession();

  if (!session) return null;

  async function logout() {
    await authClient.signOut();
    clearToken();
    setOpen(false);
    navigate("/home");
  }

  const name = session.user?.name?.split(" ")[0] || "criador";

  return (
    <>
      {/* trigger */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Menu do app"
        className="fixed top-3.5 left-3.5 z-[60] flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface/90 backdrop-blur-xl"
      >
        <div className="space-y-1.5">
          <span className="block h-0.5 w-5 bg-text" />
          <span className="block h-0.5 w-5 bg-text" />
          <span className="block h-0.5 w-5 bg-text" />
        </div>
      </button>

      {/* overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* drawer */}
      <aside
        className={`fixed top-0 left-0 z-[80] h-full w-[80%] max-w-xs bg-surface border-r border-line transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-line">
          <span className="text-gradient-gold font-extrabold tracking-tight">CANVA CASH</span>
          <button onClick={() => setOpen(false)} aria-label="Fechar" className="text-muted hover:text-text text-xl leading-none">
            ✕
          </button>
        </div>

        <div className="px-5 py-4 border-b border-line">
          <p className="text-xs text-muted">Bem-vindo,</p>
          <p className="font-bold">{name} 👋</p>
        </div>

        <nav className="px-3 py-4 space-y-1">
          {ITEMS.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                location === it.href ? "bg-surface-2 text-gold" : "text-text hover:bg-surface-2"
              }`}
            >
              <span className="text-lg">{it.icon}</span>
              {it.label}
            </Link>
          ))}
        </nav>

        <div className="px-3 pb-6 mt-auto">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-danger hover:bg-surface-2 transition-colors"
          >
            <span className="text-lg">🚪</span> Sair
          </button>
        </div>
      </aside>
    </>
  );
}
