import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "motion/react";
import { authClient, captureToken } from "../lib/auth";
import { CTAButton } from "../components/button";

export default function Cadastro() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(k: keyof typeof form, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password.length < 8) return setError("A senha precisa ter ao menos 8 caracteres.");
    if (form.password !== form.confirm) return setError("As senhas não conferem.");
    setLoading(true);
    const { error: err } = await authClient.signUp.email(
      { name: form.name, email: form.email, password: form.password },
      { onSuccess: captureToken },
    );
    setLoading(false);
    if (err) return setError(err.message || "Não foi possível criar a conta.");
    navigate("/dashboard");
  }

  return (
    <AuthShell
      title={
        <>
          Crie sua conta e ganhe <span className="text-gradient-gold">7 dias grátis</span>
        </>
      }
      subtitle="Ao criar sua conta você inicia automaticamente seu período de teste de 7 dias."
    >
      <form onSubmit={submit} className="space-y-4">
        <AuthField label="Nome completo" type="text" value={form.name} onChange={(v) => update("name", v)} placeholder="Seu nome" />
        <AuthField label="E-mail" type="email" value={form.email} onChange={(v) => update("email", v)} placeholder="voce@email.com" />
        <AuthField label="Senha" type="password" value={form.password} onChange={(v) => update("password", v)} placeholder="Mínimo 8 caracteres" />
        <AuthField label="Confirmar senha" type="password" value={form.confirm} onChange={(v) => update("confirm", v)} placeholder="Repita a senha" />
        {error && <p className="text-sm text-danger">{error}</p>}
        <CTAButton type="submit" variant="green" className="w-full" >
          {loading ? "Criando..." : "Criar minha conta grátis"}
        </CTAButton>
      </form>
      <p className="mt-5 text-center text-xs text-faint">Sem cartão de crédito. Cancele quando quiser.</p>
      <p className="mt-4 text-center text-sm text-muted">
        Já tenho conta →{" "}
        <Link href="/login" className="text-gold hover:underline">
          Fazer login
        </Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: React.ReactNode;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-ink flex items-center justify-center px-5 py-12 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-green/10 blur-[120px]" />
      </div>
      <div className="absolute inset-0 grain opacity-50" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <Link href="/" className="flex items-center justify-center gap-2 font-extrabold">
          <span className="text-gradient-gold text-xl">CANVA CASH</span>
          <span className="text-[10px] font-bold text-green border border-green/40 rounded px-1.5 py-0.5">APP</span>
        </Link>
        <div className="mt-8 card-surface rounded-3xl p-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-center leading-snug">{title}</h1>
          <p className="mt-2 text-sm text-muted text-center">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}

export function AuthField({
  label,
  type,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-muted">{label}</label>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm text-text placeholder:text-faint focus:border-gold/50 focus:outline-none transition-colors"
      />
    </div>
  );
}
