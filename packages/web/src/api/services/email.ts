import { spawn } from "node:child_process";

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * Sends email via the platform's `send-email` CLI available in the sandbox.
 * Keeps everything server-side. Falls back to console logging if the CLI is missing.
 */
export async function sendEmail({ to, subject, html }: SendEmailOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const child = spawn("send-email", ["--to", to, "--subject", subject, "--html", "-"], {
        stdio: ["pipe", "ignore", "pipe"],
      });
      let stderr = "";
      child.stderr.on("data", (d) => (stderr += d.toString()));
      child.on("error", (err) => {
        console.error("[email] spawn error:", err.message);
        // Don't hard-fail the request if the mailer is unavailable in dev.
        resolve();
      });
      child.on("close", (code) => {
        if (code === 0) return resolve();
        console.error("[email] exit", code, stderr);
        resolve();
      });
      child.stdin.write(html);
      child.stdin.end();
    } catch (e) {
      console.error("[email] failed:", e);
      resolve();
    }
  });
}

export function trialEndedEmailHtml(name: string, proLink: string, lifetimeLink: string): string {
  return `
  <div style="margin:0;padding:32px 0;background:#0a0a0a;font-family:'Poppins',Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;background:#141414;border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:36px;">
      <div style="font-size:20px;font-weight:800;color:#FFD700;">CANVA CASH <span style="font-size:11px;color:#00E676;border:1px solid rgba(0,230,118,0.4);border-radius:6px;padding:2px 6px;">APP</span></div>
      <h1 style="color:#F5F5F5;font-size:23px;margin:24px 0 10px;">Seus 7 dias grátis acabaram ⏳</h1>
      <p style="color:#A0A0A0;font-size:14px;line-height:1.7;margin:0 0 18px;">Olá${name ? ", " + name : ""}! Seu período de teste gratuito chegou ao fim. A partir de agora sua conta continua ativa, mas com <strong style="color:#F5F5F5;">acesso limitado</strong>: você ainda pode usar a IA Geradora de Ideias, mas as ferramentas PRO (Conecta Compradores e Automatiza Processos) ficaram bloqueadas.</p>
      <p style="color:#A0A0A0;font-size:14px;line-height:1.7;margin:0 0 24px;">Para liberar tudo de novo e continuar lucrando, escolha um plano:</p>
      <a href="${proLink}" style="display:block;background:linear-gradient(135deg,#00E676,#00C853);color:#0a0a0a;font-weight:700;text-decoration:none;text-align:center;border-radius:14px;padding:16px;font-size:15px;margin:0 0 12px;">Assinar PRO — R$ 27/mês →</a>
      <a href="${lifetimeLink}" style="display:block;background:linear-gradient(135deg,#FFD700,#FFC107);color:#0a0a0a;font-weight:700;text-decoration:none;text-align:center;border-radius:14px;padding:16px;font-size:15px;">Plano Vitalício — R$ 197 (pague uma vez) →</a>
      <p style="color:#6B6B6B;font-size:12px;line-height:1.6;margin:24px 0 0;">Continuar no plano grátis também está ok — você mantém acesso à IA de ideias e ao seu painel de vendas. 💛</p>
    </div>
  </div>`;
}

export function trialReminderEmailHtml(name: string, proLink: string, lifetimeLink: string): string {
  return `
  <div style="margin:0;padding:32px 0;background:#0a0a0a;font-family:'Poppins',Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;background:#141414;border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:36px;">
      <div style="font-size:20px;font-weight:800;color:#FFD700;">CANVA CASH <span style="font-size:11px;color:#00E676;border:1px solid rgba(0,230,118,0.4);border-radius:6px;padding:2px 6px;">APP</span></div>
      <h1 style="color:#F5F5F5;font-size:23px;margin:24px 0 10px;">Falta 1 dia do seu teste grátis ⏰</h1>
      <p style="color:#A0A0A0;font-size:14px;line-height:1.7;margin:0 0 18px;">Olá${name ? ", " + name : ""}! Seu período de teste gratuito do CANVA CASH termina <strong style="color:#F5F5F5;">amanhã</strong>. Depois disso, as ferramentas PRO (Conecta Compradores e Automatiza Processos) ficarão bloqueadas até você escolher um plano.</p>
      <p style="color:#A0A0A0;font-size:14px;line-height:1.7;margin:0 0 24px;">Aproveite as últimas 24h — e se quiser continuar com tudo liberado, garanta seu plano agora:</p>
      <a href="${proLink}" style="display:block;background:linear-gradient(135deg,#00E676,#00C853);color:#0a0a0a;font-weight:700;text-decoration:none;text-align:center;border-radius:14px;padding:16px;font-size:15px;margin:0 0 12px;">Assinar PRO — R$ 27/mês →</a>
      <a href="${lifetimeLink}" style="display:block;background:linear-gradient(135deg,#FFD700,#FFC107);color:#0a0a0a;font-weight:700;text-decoration:none;text-align:center;border-radius:14px;padding:16px;font-size:15px;">Plano Vitalício — R$ 197 (pague uma vez) →</a>
      <p style="color:#6B6B6B;font-size:12px;line-height:1.6;margin:24px 0 0;">Sem pressa? Você pode continuar no plano grátis depois — mantém a IA de ideias e o painel de vendas. 💛</p>
    </div>
  </div>`;
}

export function otpEmailHtml(name: string, code: string): string {
  return `
  <div style="margin:0;padding:32px 0;background:#0a0a0a;font-family:'Poppins',Arial,sans-serif;">
    <div style="max-width:480px;margin:0 auto;background:#141414;border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:36px;">
      <div style="font-size:20px;font-weight:800;color:#FFD700;">CANVA CASH <span style="font-size:11px;color:#00E676;border:1px solid rgba(0,230,118,0.4);border-radius:6px;padding:2px 6px;">APP</span></div>
      <h1 style="color:#F5F5F5;font-size:22px;margin:24px 0 8px;">Seu código de verificação</h1>
      <p style="color:#A0A0A0;font-size:14px;line-height:1.6;margin:0 0 24px;">Olá${name ? ", " + name : ""}! Use o código abaixo para confirmar a alteração da sua senha. Ele expira em 10 minutos.</p>
      <div style="background:#0d0d0d;border:1px solid rgba(255,215,0,0.25);border-radius:14px;text-align:center;padding:20px;">
        <span style="font-size:34px;font-weight:800;letter-spacing:10px;color:#FFD700;">${code}</span>
      </div>
      <p style="color:#6B6B6B;font-size:12px;line-height:1.6;margin:24px 0 0;">Se você não solicitou isso, ignore este e-mail. Sua senha continua segura.</p>
    </div>
  </div>`;
}
