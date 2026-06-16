import { useState } from "react";
import { Link, useLocation } from "wouter";
import { authClient, captureToken } from "../lib/auth";
import { CTAButton } from "../components/button";
import { AuthShell, AuthField } from "./cadastro";

export default function Login() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: err } = await authClient.signIn.email(
      { email: form.email, password: form.password },
      { onSuccess: captureToken },
    );
    setLoading(false);
    if (err) return setError(err.message || "E-mail ou senha incorretos.");
    navigate("/dashboard");
  }

  return (
    <AuthShell
      title={
        <>
          Bem-vindo de <span className="text-gradient-gold">volta</span>
        </>
      }
      subtitle="Entre para acessar seu dashboard e continuar vendendo."
    >
      <form onSubmit={submit} className="space-y-4">
        <AuthField label="E-mail" type="email" value={form.email} onChange={(v) => setForm((f) => ({ ...f, email: v }))} placeholder="voce@email.com" />
        <AuthField label="Senha" type="password" value={form.password} onChange={(v) => setForm((f) => ({ ...f, password: v }))} placeholder="Sua senha" />
        {error && <p className="text-sm text-danger">{error}</p>}
        <CTAButton type="submit" variant="green" className="w-full">
          {loading ? "Entrando..." : "Entrar"}
        </CTAButton>
      </form>
      <p className="mt-5 text-center text-sm text-muted">
        Ainda não tem conta?{" "}
        <Link href="/cadastro" className="text-gold hover:underline">
          Criar grátis
        </Link>
      </p>
    </AuthShell>
  );
}
