import { Link } from "wouter";
import { NAV_LINKS } from "../lib/config";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#0a0a0a]">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-extrabold">
              <span className="text-gradient-gold text-xl">CANVA CASH</span>
              <span className="text-[10px] font-bold text-green border border-green/40 rounded px-1.5 py-0.5">APP</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted leading-relaxed">
              Seu assistente para criar e vender produtos digitais no Canva todos os dias —
              sem estoque, sem frete, sem complicação.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-faint">Navegar</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-faint">Conta</h4>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/cadastro" className="text-sm text-muted hover:text-gold">Criar conta</Link></li>
              <li><Link href="/login" className="text-sm text-muted hover:text-gold">Entrar</Link></li>
              <li><Link href="/sobre" className="text-sm text-muted hover:text-gold">Sobre / Contato</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-faint">© {new Date().getFullYear()} CANVA CASH APP. Todos os direitos reservados.</p>
          <p className="text-xs text-faint">Feito para quem age. 🚀</p>
        </div>
      </div>
    </footer>
  );
}
