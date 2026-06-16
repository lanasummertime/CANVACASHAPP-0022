import { Link } from "wouter";
import type { Product } from "../../api/content";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link
      href={`/produto/${product.slug}`}
      className="group card-surface rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:glow-gold"
    >
      <div className="flex items-center justify-between">
        <span className="text-3xl">{product.icon}</span>
        <span className="text-[11px] font-bold text-faint">
          #{String(product.num).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold leading-snug group-hover:text-gold transition-colors">
        {product.name}
      </h3>
      <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{product.short}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs font-semibold text-green bg-green/10 border border-green/20 rounded-full px-3 py-1">
          {product.profitLabel}
        </span>
        <span className="text-gold transition-transform group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}
