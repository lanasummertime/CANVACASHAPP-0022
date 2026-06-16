import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "../components/app-layout";
import { CTAButton } from "../components/button";
import { Reveal } from "../components/reveal";
import { api } from "../lib/api";

async function fetchMe() {
  const res = await api.me.$get();
  if (!res.ok) throw new Error("unauthorized");
  return res.json();
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled,
}: {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-muted">{label}</label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className="mt-1.5 w-full rounded-xl bg-[#0d0d0d] border border-line px-4 py-3 text-sm placeholder:text-faint focus:border-gold/50 focus:outline-none disabled:opacity-50"
      />
    </div>
  );
}

export default function Perfil() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["me"], queryFn: fetchMe });
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankAgency, setBankAgency] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [pixKey, setPixKey] = useState("");

  // password flow
  const [pwStep, setPwStep] = useState<"idle" | "code">("idle");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    if (data) {
      setName(data.user.name ?? "");
      const p = data.profile as Record<string, string | null>;
      setPhone(p.phone ?? "");
      setBankName(p.bankName ?? "");
      setBankAgency(p.bankAgency ?? "");
      setBankAccount(p.bankAccount ?? "");
      setPixKey(p.pixKey ?? "");
    }
  }, [data]);

  const saveProfile = useMutation({
    mutationFn: async () => {
      const res = await api.me.profile.$post({
        json: { name, phone, bankName, bankAgency, bankAccount, pixKey },
      });
      if (!res.ok) throw new Error("erro");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["me"] }),
  });

  const uploadAvatar = useMutation({
    mutationFn: async (file: File) => {
      const pres = await api.me.avatar.presign.$post({ json: { contentType: file.type } });
      const { url, key } = await pres.json();
      await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      const res = await api.me.avatar.$post({ json: { key } });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["me"] }),
  });

  const requestCode = useMutation({
    mutationFn: async () => {
      const res = await api.me.password.request.$post();
      return res.json();
    },
    onSuccess: () => {
      setPwStep("code");
      setPwMsg("Enviamos um código de 6 dígitos para o seu e-mail.");
    },
  });

  const confirmPw = useMutation({
    mutationFn: async () => {
      const res = await api.me.password.confirm.$post({ json: { code, newPassword } });
      const json = await res.json();
      if (!res.ok) throw new Error((json as { message?: string }).message ?? "erro");
      return json;
    },
    onSuccess: () => {
      setPwStep("idle");
      setCode("");
      setNewPassword("");
      setPwMsg("Senha alterada com sucesso ✓");
    },
    onError: (e: Error) => setPwMsg(e.message),
  });

  if (isLoading || !data)
    return (
      <AppLayout footer={false}>
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
        </div>
      </AppLayout>
    );

  const avatar = (data.profile as { avatarUrlSigned?: string | null }).avatarUrlSigned;
  const initial = (data.user.name || data.user.email || "?")[0].toUpperCase();

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Conta</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Perfil</h1>
            <p className="mt-1 text-muted text-sm">Gerencie seus dados pessoais e bancários.</p>
          </div>
        </Reveal>

        {/* avatar */}
        <Reveal delay={0.05}>
          <div className="mt-8 card-surface rounded-3xl p-7 flex items-center gap-5">
            <div className="h-20 w-20 rounded-full overflow-hidden bg-[#0d0d0d] border border-line flex items-center justify-center text-2xl font-bold text-gold">
              {avatar ? <img src={avatar} alt="Avatar" className="h-full w-full object-cover" /> : initial}
            </div>
            <div>
              <p className="font-bold">{data.user.name || "Sem nome"}</p>
              <p className="text-xs text-muted">{data.user.email}</p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadAvatar.mutate(f);
                }}
              />
              <button
                onClick={() => fileRef.current?.click()}
                className="mt-2 text-xs font-semibold text-gold hover:underline"
              >
                {uploadAvatar.isPending ? "Enviando..." : "Trocar foto"}
              </button>
            </div>
          </div>
        </Reveal>

        {/* personal */}
        <Reveal delay={0.1}>
          <div className="mt-6 card-surface rounded-3xl p-7">
            <h2 className="font-bold">Dados pessoais</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Nome completo" value={name} onChange={setName} placeholder="Seu nome" />
              <Field label="E-mail" value={data.user.email} disabled />
              <Field label="Telefone / WhatsApp" value={phone} onChange={setPhone} placeholder="(00) 00000-0000" />
            </div>
          </div>
        </Reveal>

        {/* bank */}
        <Reveal delay={0.15}>
          <div className="mt-6 card-surface rounded-3xl p-7">
            <h2 className="font-bold">Dados bancários</h2>
            <p className="mt-1 text-xs text-muted">Para receber os pagamentos das suas vendas.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Banco" value={bankName} onChange={setBankName} placeholder="Ex: Nubank" />
              <Field label="Agência" value={bankAgency} onChange={setBankAgency} placeholder="0001" />
              <Field label="Conta" value={bankAccount} onChange={setBankAccount} placeholder="00000-0" />
              <Field label="Chave PIX" value={pixKey} onChange={setPixKey} placeholder="CPF, e-mail ou telefone" />
            </div>
            <div className="mt-6">
              <CTAButton type="button" onClick={() => saveProfile.mutate()} variant="green">
                {saveProfile.isPending ? "Salvando..." : saveProfile.isSuccess ? "Salvo ✓" : "Salvar alterações"}
              </CTAButton>
            </div>
          </div>
        </Reveal>

        {/* password */}
        <Reveal delay={0.2}>
          <div className="mt-6 card-surface rounded-3xl p-7">
            <h2 className="font-bold">Alterar senha</h2>
            <p className="mt-1 text-xs text-muted">
              Por segurança, enviamos um código para o seu e-mail antes de trocar a senha.
            </p>

            {pwStep === "idle" ? (
              <div className="mt-5">
                <CTAButton type="button" variant="gold" onClick={() => requestCode.mutate()}>
                  {requestCode.isPending ? "Enviando código..." : "Enviar código por e-mail"}
                </CTAButton>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Código (6 dígitos)" value={code} onChange={setCode} placeholder="000000" />
                <Field label="Nova senha" type="password" value={newPassword} onChange={setNewPassword} placeholder="mín. 8 caracteres" />
                <div className="sm:col-span-2 flex gap-3">
                  <CTAButton type="button" variant="green" onClick={() => confirmPw.mutate()}>
                    {confirmPw.isPending ? "Confirmando..." : "Confirmar nova senha"}
                  </CTAButton>
                  <button onClick={() => requestCode.mutate()} className="text-xs text-muted hover:text-text self-center">
                    Reenviar código
                  </button>
                </div>
              </div>
            )}
            {pwMsg && <p className="mt-3 text-xs text-green">{pwMsg}</p>}
          </div>
        </Reveal>
      </div>
    </AppLayout>
  );
}
