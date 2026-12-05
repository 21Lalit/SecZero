"use client";
import { createBrowserClient } from "@supabase/ssr";
import { publicConfig } from "@/lib/env/public";
import type { Database } from "./database";

export function browserClient() {
  const config = publicConfig();
  return config.ok
    ? createBrowserClient<Database>(config.url, config.key)
    : null;
}
