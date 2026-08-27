const allowedRoots = ["/cliente", "/admin"] as const;

/** Restricts post-auth navigation to known internal application boundaries. */
export function safeReturnTo(candidate: FormDataEntryValue | string | null | undefined): string {
  if (typeof candidate !== "string" || !candidate.startsWith("/") || candidate.startsWith("//")) {
    return "/cliente";
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate, "https://internal.invalid");
  } catch {
    return "/cliente";
  }

  if (parsed.origin !== "https://internal.invalid" || candidate.includes("\\")) return "/cliente";
  const allowed = allowedRoots.some((root) => parsed.pathname === root || parsed.pathname.startsWith(`${root}/`));
  return allowed ? `${parsed.pathname}${parsed.search}` : "/cliente";
}
