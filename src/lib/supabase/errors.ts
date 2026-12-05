export function classifyFailure(status?: number) {
  if (status === undefined) return "configuration-missing";
  if (status === 401) return "authentication-required";
  if (status === 403) return "access-denied";
  if (status === 0 || status === 408 || status === 429 || status >= 500)
    return "transient-failure";
  return "request-failed";
}
