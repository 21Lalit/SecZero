export type PublicConfig =
  { ok: true; url: string; key: string } | { ok: false; fields: string[] };
export function parsePublicConfig(
  rawUrl?: string,
  rawKey?: string,
): PublicConfig {
  const fields: string[] = [];
  let origin = "";
  try {
    const url = new URL(rawUrl ?? "");
    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && loopback))
      throw new Error();
    if (
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      throw new Error();
    origin = url.origin;
  } catch {
    fields.push("NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!rawKey || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(rawKey))
    fields.push("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
  if (fields.length || !rawKey) return { ok: false, fields };
  return { ok: true, url: origin, key: rawKey };
}
export function publicConfig(): PublicConfig {
  return parsePublicConfig(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}
