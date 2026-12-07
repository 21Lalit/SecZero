import type { NextConfig } from "next";
import { protectedRoutes } from "./src/config/review-routes.ts";
import { parsePublicConfig } from "./src/lib/env/public.ts";

const settings = parsePublicConfig(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);
// Replace invalid values before Next can inline a mistaken secret into a client bundle.
if (!settings.ok) {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "";
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "";
}
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return Array.from(protectedRoutes, (source) => ({
      source,
      destination: "/auth/sign-in?next=" + encodeURIComponent(source),
      permanent: false,
    }));
  },
  devIndicators: false,
  turbopack: { root: process.cwd() },
};
export default config;
