import { FoundationShell } from "@/components/layout/foundation-shell";
import { serverConfig } from "@/lib/env/server";
export const metadata = { title: "Account" };
export default function Page() {
  const title = serverConfig().ok
    ? "Customer access is forthcoming"
    : "Account service unavailable";
  return (
    <FoundationShell
      title="Account"
      description="Customer profiles, addresses and order history will live here."
      phase={title}
      access="This public preview contains no account records. Future server and database checks must establish ownership."
    />
  );
}
