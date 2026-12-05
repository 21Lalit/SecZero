import type { NextRequest } from "next/server";
import { refreshSession } from "@/lib/supabase/session-refresh";
export function proxy(request: NextRequest) {
  return refreshSession(request);
}
export const config = { matcher: ["/account/:path*", "/admin/:path*"] };
