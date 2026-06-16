import { motion } from "motion/react";
import { Link } from "wouter";
import { CTAButton } from "../components/button";

export default function Splash() {
  return (
    <div className="relative min-h-screen bg-ink overflow-hidden flex items-center justify-center px-5">
      {/* glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[120px]" />
        <div className="absolute left-1/2 bottom-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-green/10 blur-[120px]" />
      </div>
      <div className="absolute inset-0 grain opacity-60" />

      <div className="relative z-10 w-full max-w-lg text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-faint">
            <span className="h-px w-6 bg-gold/50" />
            Produtos Digitais · Renda Real
            <span className="h-px w-6 bg-gold/50" />
          </div>

          <h1 className="mt-6 text-5xl sm:text-6xl font-extrabold tracking-tight">
            <span className="text-gradient-gold">CANVA CASH</span>
            <br />
            <span className="text-text text-3xl sm:text-4xl">APP</span>
          </h1>
        </motion.div>

        <motion.p
          className="mt-6 text-lg text-muted leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Seu assistente para vender produtos digitais{" "}
          <span className="text-text font-semibold">todos os dias.</span>
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <CTAButton href="/cadastro" variant="green" className="w-full sm:w-auto text-base px-8 py-4">
            🚀 Começar meus 7 dias grátis
          </CTAButton>
          <p className="text-xs text-faint">Sem cartão de crédito. Cancele quando quiser.</p>
          <Link href="/login" className="text-sm text-muted hover:text-gold">
            Já tenho uma conta → Fazer login
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12"
        >
          <Link href="/home" className="text-xs text-faint hover:text-muted underline underline-offset-4">
            Conhecer o app primeiro
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
