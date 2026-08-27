/** Applies Better Auth's rotated cookies to a server-side follow-up request. */
export function requestWithAuthCookies(request: Request, response: Response): Request {
  const cookies = new Map<string, string>();
  for (const item of (request.headers.get("cookie") ?? "").split(";")) {
    const separator = item.indexOf("=");
    if (separator > 0) cookies.set(item.slice(0, separator).trim(), item.slice(separator + 1).trim());
  }
  for (const item of response.headers.getSetCookie()) {
    const pair = item.split(";", 1)[0];
    const separator = pair.indexOf("=");
    if (separator <= 0) continue;
    const name = pair.slice(0, separator);
    const value = pair.slice(separator + 1);
    if (!value || /max-age=0/i.test(item)) cookies.delete(name);
    else cookies.set(name, value);
  }

  const headers = new Headers(request.headers);
  headers.set("cookie", [...cookies].map(([name, value]) => `${name}=${value}`).join("; "));
  return new Request(request.url, { headers });
}
