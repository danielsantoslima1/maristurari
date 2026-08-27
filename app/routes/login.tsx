import { useEffect, useRef } from "react";
import { data, Form, redirect, useActionData, useNavigation, useSearchParams } from "react-router";
import { FormField } from "../components/form-field";
import { authCookieHeaders, callAuth, readAuthJson } from "../server/auth/handler.server";
import { getAuth } from "../server/auth/auth.server";
import { safeReturnTo } from "../server/auth/redirects";
import type { Route } from "./+types/login";

type ActionResult = { error: string };

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  if (session) throw redirect(safeReturnTo(new URL(request.url).searchParams.get("returnTo")));
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const returnTo = safeReturnTo(form.get("returnTo"));
  const response = await callAuth(request, "/sign-in/email", {
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
    rememberMe: true,
  });
  const result = await readAuthJson<{ twoFactorRedirect?: boolean }>(response);

  if (!response.ok) {
    return data<ActionResult>({ error: "Não foi possível entrar com os dados informados." }, { status: 400 });
  }
  if (result?.twoFactorRedirect) {
    throw redirect(`/entrar/segundo-fator?returnTo=${encodeURIComponent(returnTo)}`, {
      headers: authCookieHeaders(response),
    });
  }
  throw redirect(returnTo, { headers: authCookieHeaders(response) });
}

export default function Login() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const errorRef = useRef<HTMLParagraphElement>(null);
  const submitting = navigation.state === "submitting";

  useEffect(() => { if (actionData?.error) errorRef.current?.focus(); }, [actionData]);

  return (
    <section className="auth-card" aria-labelledby="login-title">
      <h1 id="login-title">Entrar</h1>
      {searchParams.get("cadastro") === "concluido" && (
        <p className="status success" role="status">Cadastro recebido. Entre com seus dados para continuar.</p>
      )}
      {searchParams.get("mfa") === "habilitado" && (
        <p className="status success" role="status">Autenticação em duas etapas ativada. Entre novamente para confirmar o segundo fator.</p>
      )}
      {actionData?.error && <p ref={errorRef} tabIndex={-1} id="login-error" className="status error" role="alert">{actionData.error}</p>}
      <Form method="post" aria-describedby={actionData?.error ? "login-error" : undefined}>
        <input type="hidden" name="returnTo" value={safeReturnTo(searchParams.get("returnTo"))} />
        <FormField label="E-mail" name="email" type="email" autoComplete="email" />
        <FormField label="Senha" name="password" type="password" autoComplete="current-password" minLength={8} />
        <button type="submit" disabled={submitting}>{submitting ? "Entrando…" : "Entrar"}</button>
      </Form>
    </section>
  );
}
