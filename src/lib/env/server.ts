import "server-only";
import { publicConfig } from "./public";
// No elevated credentials are needed for request-scoped database access.
export function serverConfig() {
  return publicConfig();
}
