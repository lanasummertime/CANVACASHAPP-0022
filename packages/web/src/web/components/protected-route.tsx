import { Redirect } from "wouter";
import type { ReactNode } from "react";
import { authClient } from "../lib/auth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending)
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-2 border-line border-t-gold animate-spin" />
      </div>
    );
  if (!session) return <Redirect to="/login" />;
  return <>{children}</>;
}
