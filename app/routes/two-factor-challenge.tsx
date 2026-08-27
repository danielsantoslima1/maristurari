import { data, Form, redirect, useActionData, useNavigation, useSearchParams } from "react-router";
import { authCookieHeaders, callAuth } from "../server/auth/handler.server";
import { getAuth } from "../server/auth/auth.server";
import { safeReturnTo } from "../server/auth/redirects";
import type { Route } from "./+types/two-factor-challenge";

export async function loader({ request }: Route.LoaderArgs) {
  if (await getAuth().api.getSession({ headers: request.headers })) {
    throw redirect(safeReturnTo(new URL(request.url).searchParams.get("returnTo")));
  }
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const returnTo = safeReturnTo(form.get("returnTo"));
  const method = form.get("method") === "backup" ? "backup" : "totp";
  const response = await callAuth(
    request,
    method === "backup" ? "/two-factor/verify-backup-code" : "/two-factor/verify-totp",
    method === "backup"
      ? { code: String(form.get("code") ?? "").trim(), disableSession: false, trustDevice: false }
      : { code: String(form.get("code") ?? "").trim(), trustDevice: false },
  );
  if (!response.ok) {
    return data({ error: "Não foi possível confirmar o segundo fator." }, { status: 400 });
  }
  throw redirect(returnTo, { headers: authCookieHeaders(response) });
}

export default function TwoFactorChallenge() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const submitting = navigation.state === "submitting";

  return (
    <section className="auth-card" aria-labelledby="two-factor-title">
      <h1 id="two-factor-title">Confirmar segundo fator</h1>
      <p>Use o código atual do aplicativo autenticador ou um código de recuperação.</p>
      {actionData?.error && <p id="two-factor-error" className="status error" role="alert">{actionData.error}</p>}
      <Form method="post" aria-describedby={actionData?.error ? "two-factor-error" : undefined}>
        <input type="hidden" name="returnTo" value={safeReturnTo(searchParams.get("returnTo"))} />
        <div className="form-field">
          <label htmlFor="method">Método</label>
          <select id="method" name="method" defaultValue="totp">
            <option value="totp">Aplicativo autenticador</option>
            <option value="backup">Código de recuperação</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="code">Código</label>
          <input id="code" name="code" autoComplete="one-time-code" required />
        </div>
        <button type="submit" disabled={submitting}>{submitting ? "Confirmando…" : "Confirmar"}</button>
      </Form>
    </section>
  );
}
