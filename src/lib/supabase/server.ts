import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { serverConfig } from "@/lib/env/server";
import type { Database } from "./database";

// Read-only server component client. The proxy owns request-time refresh and response writes.
export async function serverClient() {
  const config = serverConfig();
  if (!config.ok) return null;
  const jar = await cookies();
  return createServerClient<Database>(config.url, config.key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: () => {
        /* RSC cannot mutate the outgoing response. */
      },
    },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}
