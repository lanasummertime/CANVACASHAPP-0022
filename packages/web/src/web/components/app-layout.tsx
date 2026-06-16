import { useEffect, useRef, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "./layout";
import { api } from "../lib/api";
import { applyTheme, hasStoredTheme, type Theme } from "../lib/theme";

async function fetchMe() {
  const res = await api.me.$get();
  if (!res.ok) throw new Error("unauthorized");
  return res.json();
}

/** Layout for logged-in app pages: unified nav + applies saved theme on first load only. */
export function AppLayout({ children, footer = true }: { children: ReactNode; footer?: boolean }) {
  const { data } = useQuery({ queryKey: ["me"], queryFn: fetchMe });
  const synced = useRef(false);

  // Apply the server-stored theme exactly once (first time the profile loads),
  // so we never override a manual change the user makes afterwards.
  useEffect(() => {
    if (synced.current) return;
    // Only apply the server theme if the user hasn't set a local preference,
    // so a manual toggle is never overridden on first load.
    if (hasStoredTheme()) {
      synced.current = true;
      return;
    }
    const serverTheme = (data?.profile as { theme?: string } | undefined)?.theme as Theme | undefined;
    if (serverTheme) {
      applyTheme(serverTheme);
      synced.current = true;
    }
  }, [data]);

  return <Layout footer={footer}>{children}</Layout>;
}
