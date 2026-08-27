import { data, Form, redirect, useActionData, useLoaderData, useNavigation, useSearchParams } from "react-router";
import { FormField } from "../components/form-field";
import { authCookieHeaders, callAuth, readAuthJson } from "../server/auth/handler.server";
import { requireSession } from "../server/auth/guards.server";
import type { Route } from "./+types/client-security";

type EnrollmentResult = {
  stage: "verify";
  totpUri: string;
  backupCodes: string[];
};

export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireSession(request);
  return { twoFactorEnabled: session.user.twoFactorEnabled === true };
}

export async function action({ request }: Route.ActionArgs) {
  await requireSession(request);
  const form = await request.formData();
  const intent = String(form.get("intent") ?? "");

  if (intent === "enable") {
    const response = await callAuth(request, "/two-factor/enable", {
      password: String(form.get("password") ?? ""),
      method: "totp",
      issuer: "Maristurari",
    });
    const result = await readAuthJson<{ method?: string; totpURI?: string; backupCodes?: string[] }>(response);
    if (!response.ok || result?.method !== "totp" || !result.totpURI || !result.backupCodes) {
      return data({ error: "Não foi possível iniciar a autenticação em duas etapas." }, { status: 400 });
    }
    return data<EnrollmentResult>({ stage: "verify", totpUri: result.totpURI, backupCodes: result.backupCodes });
  }

  if (intent === "verify") {
    const response = await callAuth(request, "/two-factor/verify-totp", {
      code: String(form.get("code") ?? "").trim(),
      trustDevice: false,
    });
    if (!response.ok) return data({ error: "O código informado não pôde ser confirmado." }, { status: 400 });

    throw redirect("/entrar?mfa=habilitado", { headers: authCookieHeaders(response) });
  }

  if (intent === "disable") {
    const response = await callAuth(request, "/two-factor/disable", {
      password: String(form.get("password") ?? ""),
    });
    if (!response.ok) return data({ error: "Não foi possível desativar a autenticação em duas etapas." }, { status: 400 });
    throw redirect("/cliente/seguranca?mfa=desativado", { headers: authCookieHeaders(response) });
  }

  return data({ error: "Ação de segurança inválida." }, { status: 400 });
}

export default function ClientSecurity() {
  const { twoFactorEnabled } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const submitting = navigation.state === "submitting";
  const enrollment = actionData && "stage" in actionData ? actionData : null;

  return (
    <section className="auth-card wide" aria-labelledby="security-title">
      <h1 id="security-title">Segurança</h1>
      {searchParams.get("adminMfa") === "required" && (
        <p className="status notice" role="status">Contas administrativas precisam ativar o segundo fator antes de acessar o admin.</p>
      )}
      <p>Segundo fator: <strong>{twoFactorEnabled ? "ativado" : "desativado"}</strong></p>
      {actionData && "error" in actionData && <p className="status error" role="alert">{actionData.error}</p>}
      {searchParams.get("mfa") === "desativado" && (
        <p className="status success" role="status">Autenticação em duas etapas desativada.</p>
      )}

      {!twoFactorEnabled && !enrollment && (
        <Form method="post">
          <input type="hidden" name="intent" value="enable" />
          <FormField label="Senha atual" name="password" type="password" autoComplete="current-password" minLength={8} />
          <button type="submit" disabled={submitting}>{submitting ? "Preparando…" : "Ativar com aplicativo autenticador"}</button>
        </Form>
      )}

      {enrollment && (
        <div className="enrollment" aria-labelledby="enrollment-title">
          <h2 id="enrollment-title">Configurar aplicativo autenticador</h2>
          <p>Adicione manualmente esta URI ao aplicativo. Ela é secreta e aparece somente nesta etapa.</p>
          <code className="secret-value">{enrollment.totpUri}</code>
          <h3>Códigos de recuperação</h3>
          <p>Guarde estes códigos em local seguro antes de confirmar. Cada código funciona uma única vez.</p>
          <ul className="backup-codes">
            {enrollment.backupCodes.map((code) => <li key={code}><code>{code}</code></li>)}
          </ul>
          <Form method="post">
            <input type="hidden" name="intent" value="verify" />
            <div className="form-field">
              <label htmlFor="code">Primeiro código do aplicativo</label>
              <input id="code" name="code" autoComplete="one-time-code" inputMode="numeric" required />
            </div>
            <button type="submit" disabled={submitting}>{submitting ? "Confirmando…" : "Confirmar e encerrar sessões"}</button>
          </Form>
        </div>
      )}

      {twoFactorEnabled && (
        <Form method="post">
          <input type="hidden" name="intent" value="disable" />
          <FormField label="Senha atual" name="password" type="password" autoComplete="current-password" minLength={8} />
          <button type="submit" className="button-danger" disabled={submitting}>{submitting ? "Desativando…" : "Desativar segundo fator"}</button>
        </Form>
      )}
    </section>
  );
}
