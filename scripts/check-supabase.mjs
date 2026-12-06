import { existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { parsePublicConfig } from "../src/lib/env/public.ts";
import { classifyFailure } from "../src/lib/supabase/errors.ts";

async function check() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const config = parsePublicConfig(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
  const mode = process.env.SECZERO_SUPABASE_MODE;
  const selected = ["local", "hosted-development"].includes(mode)
    ? mode
    : "unselected";
  console.log(new Date().toISOString(), "development mode:", selected);
  if (!config.ok)
    throw new Error(
      "Configuration missing or invalid: " +
        config.fields.join(", ") +
        ". No request sent.",
    );
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(
    new URL(config.url).hostname,
  );
  if (selected !== (loopback ? "local" : "hosted-development"))
    throw new Error(
      "SECZERO_SUPABASE_MODE must confirm the dedicated development target. No request sent.",
    );
  const client = createClient(config.url, config.key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          redirect: "error",
          signal: AbortSignal.timeout(8000),
        }),
    },
  });
  console.log("Dispatching one read of the development fixture.");
  const { data, error, status } = await client
    .from("foundation_probe")
    .select("id,marker")
    .eq("id", 1)
    .limit(2)
    .retry(false);
  if (error)
    throw new Error(
      "Read failed: " + classifyFailure(status) + ". Sentinel unverified.",
    );
  if (
    data?.length !== 1 ||
    data[0].id !== 1 ||
    data[0].marker !== "seczero-phase-02"
  )
    throw new Error("Unexpected fixture result. Sentinel unverified.");
  console.log("PASS: expected sentinel verified with publishable-key access.");
}
check().catch((error) => {
  const safe =
    /^(Configuration missing or invalid: (NEXT_PUBLIC_SUPABASE_(URL|PUBLISHABLE_KEY)(, )?)+\. No request sent\.|SECZERO_SUPABASE_MODE must confirm the dedicated development target\. No request sent\.|Read failed: [a-z-]+\. Sentinel unverified\.|Unexpected fixture result\. Sentinel unverified\.)$/;
  console.error(
    error instanceof Error && safe.test(error.message)
      ? error.message
      : "Connectivity check unavailable. No confirmed read.",
  );
  process.exitCode = 1;
});
