import type { ReactNode } from "react";
import { Nav } from "./nav";
import { Footer } from "./footer";

export function Layout({ children, footer = true }: { children: ReactNode; footer?: boolean }) {
  return (
    <div className="min-h-screen bg-ink text-text">
      <Nav />
      <main className="pt-16">{children}</main>
      {footer && <Footer />}
    </div>
  );
}
