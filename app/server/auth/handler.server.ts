import { getAuth } from "./auth.server";
import { requestWithAuthCookies } from "./auth-cookies.server";

export async function handleAuthRequest(request: Request): Promise<Response> {
  const auth = getAuth();
  const isTotpVerification = new URL(request.url).pathname.endsWith("/two-factor/verify-totp");
  const hadFullSession = isTotpVerification
    ? await auth.api.getSession({ headers: request.headers })
    : null;
  const response = await auth.handler(request);

  // A full session before TOTP verification means enrollment, not a login
  // challenge. Revoke every pre-enrollment session at the authoritative API
  // boundary so an older cookie can never gain admin eligibility afterward.
  if (!hadFullSession || !response.ok) return response;

  const followUpRequest = requestWithAuthCookies(request, response);
  const headers = new Headers(followUpRequest.headers);
  headers.set("content-type", "application/json");
  const revokeResponse = await auth.handler(new Request(new URL("/api/auth/revoke-sessions", request.url), {
    method: "POST",
    headers,
    body: "{}",
  }));
  if (!revokeResponse.ok) {
    return Response.json({ message: "Não foi possível concluir a configuração de segurança." }, { status: 500 });
  }

  const responseHeaders = new Headers(response.headers);
  for (const cookie of revokeResponse.headers.getSetCookie()) responseHeaders.append("set-cookie", cookie);
  return new Response(response.body, { status: response.status, headers: responseHeaders });
}

/** Calls Better Auth's own HTTP boundary so its cookies and security checks remain authoritative. */
export async function callAuth(request: Request, path: string, body?: unknown): Promise<Response> {
  const headers = new Headers();
  for (const name of ["cookie", "origin", "referer", "user-agent", "sec-fetch-site", "sec-fetch-mode", "sec-fetch-dest"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  headers.set("content-type", "application/json");

  return handleAuthRequest(new Request(new URL(`/api/auth${path}`, request.url), {
    method: "POST",
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  }));
}

export async function readAuthJson<T>(response: Response): Promise<T | null> {
  try {
    return await response.clone().json() as T;
  } catch {
    return null;
  }
}

export function authCookieHeaders(response: Response): Headers {
  const headers = new Headers();
  for (const cookie of response.headers.getSetCookie()) headers.append("set-cookie", cookie);
  return headers;
}
