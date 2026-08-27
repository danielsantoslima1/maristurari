import { data, Form, redirect, useActionData, useNavigation, useSearchParams } from "react-router";
import { FormField } from "../components/form-field";
import { authCookieHeaders, callAuth } from "../server/auth/handler.server";
import { requireSession } from "../server/auth/guards.server";
import type { Route } from "./+types/client-account";

export async function loader({ request }: Route.LoaderArgs) {
  await requireSession(request);
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  await requireSession(request);
  const form = await request.formData();
  const newPassword = String(form.get("newPassword") ?? "");
  if (newPassword !== String(form.get("newPasswordConfirmation") ?? "")) {
    return data({ error: "As novas senhas precisam ser iguais." }, { status: 400 });
  }
  const response = await callAuth(request, "/change-password", {
    currentPassword: String(form.get("currentPassword") ?? ""),
    newPassword,
    revokeOtherSessions: true,
  });
  if (!response.ok) return data({ error: "Não foi possível alterar a senha." }, { status: 400 });
  throw redirect("/cliente/conta?senha=alterada", { headers: authCookieHeaders(response) });
}

export default function ClientAccount() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const submitting = navigation.state === "submitting";
  return (
    <section className="auth-card" aria-labelledby="password-title">
      <h1 id="password-title">Alterar senha</h1>
      {actionData && "error" in actionData && <p className="status error" role="alert">{actionData.error}</p>}
      {searchParams.get("senha") === "alterada" && (
        <p className="status success" role="status">Senha alterada. As outras sessões foram encerradas.</p>
      )}
      <Form method="post">
        <FormField label="Senha atual" name="currentPassword" type="password" autoComplete="current-password" minLength={8} />
        <FormField label="Nova senha" name="newPassword" type="password" autoComplete="new-password" minLength={8} />
        <FormField label="Confirmar nova senha" name="newPasswordConfirmation" type="password" autoComplete="new-password" minLength={8} />
        <button type="submit" disabled={submitting}>{submitting ? "Alterando…" : "Alterar senha"}</button>
      </Form>
    </section>
  );
}
