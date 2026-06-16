import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { authClient, clearToken } from "../lib/auth";
import { NAV_LINKS } from "../lib/config";
import { applyTheme, getStoredTheme, onThemeChange, resolveTheme, type Theme } from "../lib/theme";
import { api } from "../lib/api";

function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(getStoredTheme());
  useEffect(() => onThemeChange(() => setTheme(getStoredTheme())), []);
  const isLight = resolveTheme(theme) === "light";
  const toggle = () => {
    const next: Theme = isLight ? "dark" : "light";
    applyTheme(next);
    // Persist so it survives reloads and the server-theme sync doesn't override it.
    api.me.theme.$post({ json: { theme: next } }).catch(() => {});
  };
  return (
    <button
      onClick={toggle}
      aria-label="Alternar tema"
      title={isLight ? "Mudar para escuro" : "Mudar para claro"}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-line text-base hover:border-gold/40 transition-colors ${className}`}
    >
      {isLight ? "🌙" : "☀️"}
    </button>
  );
}

// Links shown only when the user is logged in (account area)
const APP_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Meus produtos", href: "/meus-produtos" },
  { label: "Minhas vendas", href: "/minhas-vendas" },
  { label: "Perfil", href: "/perfil" },
  { label: "Configurações", href: "/configuracoes" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { data: session } = authClient.useSession();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!session) {
      setIsAdmin(false);
      return;
    }
    api.me
      .$get()
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setIsAdmin((d?.profile as { plan?: string } | undefined)?.plan === "admin"))
      .catch(() => {});
  }, [session]);

  async function logout() {
    await authClient.signOut();
    clearToken();
    setOpen(false);
    navigate("/home");
  }

  // Full link set for the current state
  const appLinks = isAdmin ? [...APP_LINKS, { label: "Painel admin", href: "/admin" }] : APP_LINKS;
  const links = session ? [...NAV_LINKS, ...appLinks] : NAV_LINKS;
  const firstName = session?.user?.name?.split(" ")[0] || "";

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line bg-[var(--header-bg)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between gap-4">
        <Link href={session ? "/dashboard" : "/home"} className="flex items-center gap-2 font-extrabold tracking-tight shrink-0">
          <span className="text-gradient-gold text-lg">CANVA CASH</span>
          <span className="text-[10px] font-bold text-green border border-green/40 rounded px-1.5 py-0.5">APP</span>
        </Link>

        {/* desktop: one single nav bar with everything */}
        <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                location === l.href ? "text-gold" : "text-muted hover:text-text"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <ThemeToggle />
          {session ? (
            <>
              <span className="text-sm text-muted">Olá, <span className="text-text font-medium">{firstName}</span></span>
              <button onClick={logout} className="text-sm font-medium text-muted hover:text-danger">
                Sair
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-muted hover:text-text">
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="bg-green-gradient text-ink text-sm font-semibold rounded-lg px-4 py-2 hover:glow-green transition-all"
              >
                7 dias grátis
              </Link>
            </>
          )}
        </div>

        <div className="lg:hidden flex items-center gap-2">
        <ThemeToggle />
        <button
          className="text-text p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-text transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-text transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-text transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-[var(--menu-bg)] px-5 py-4 max-h-[80vh] overflow-y-auto">
          {session && (
            <p className="text-xs text-muted mb-3">Olá, <span className="text-text font-medium">{firstName}</span> 👋</p>
          )}
          <div className="space-y-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${location === l.href ? "bg-surface-2 text-gold" : "text-text hover:bg-surface-2"}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {session ? (
            <div className="mt-3 pt-3 border-t border-line space-y-1">
              <p className="px-3 pb-1 text-[11px] uppercase tracking-wide text-muted">Minha conta</p>
              {appLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${location === l.href ? "bg-surface-2 text-gold" : "text-text hover:bg-surface-2"}`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/sobre-app" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text hover:bg-surface-2">
                Mais sobre o app
              </Link>
              <button onClick={logout} className="block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-danger hover:bg-surface-2">
                Sair
              </button>
            </div>
          ) : (
            <div className="mt-3 pt-3 border-t border-line space-y-2">
              <Link href="/login" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-muted">
                Entrar
              </Link>
              <Link
                href="/cadastro"
                onClick={() => setOpen(false)}
                className="block text-center bg-green-gradient text-ink text-sm font-semibold rounded-lg px-4 py-2.5"
              >
                Começar 7 dias grátis
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
