import { useEffect, useRef } from "react";
import { data, Form, redirect, useActionData, useNavigation } from "react-router";
import { FormField } from "../components/form-field";
import { callAuth } from "../server/auth/handler.server";
import { getAuth } from "../server/auth/auth.server";
import type { Route } from "./+types/signup";

type ActionResult = { error: string };

export async function loader({ request }: Route.LoaderArgs) {
  if (await getAuth().api.getSession({ headers: request.headers })) throw redirect("/cliente");
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const confirmation = String(form.get("passwordConfirmation") ?? "");
  if (password !== confirmation) {
    return data<ActionResult>({ error: "As senhas precisam ser iguais." }, { status: 400 });
  }

  const response = await callAuth(request, "/sign-up/email", {
    name: String(form.get("name") ?? "").trim(),
    email: String(form.get("email") ?? "").trim(),
    password,
  });
  if (!response.ok) {
    return data<ActionResult>({ error: "Não foi possível concluir o cadastro com os dados informados." }, { status: 400 });
  }
  throw redirect("/entrar?cadastro=concluido");
}

export default function Signup() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const errorRef = useRef<HTMLParagraphElement>(null);
  const submitting = navigation.state === "submitting";
  useEffect(() => { if (actionData?.error) errorRef.current?.focus(); }, [actionData]);

  return (
    <section className="auth-card" aria-labelledby="signup-title">
      <h1 id="signup-title">Criar conta</h1>
      <p>Informe somente os dados necessários para acessar sua conta.</p>
      {actionData?.error && <p ref={errorRef} tabIndex={-1} id="signup-error" className="status error" role="alert">{actionData.error}</p>}
      <Form method="post" aria-describedby={actionData?.error ? "signup-error" : undefined}>
        <FormField label="Nome" name="name" autoComplete="name" />
        <FormField label="E-mail" name="email" type="email" autoComplete="email" />
        <FormField label="Senha" name="password" type="password" autoComplete="new-password" minLength={8} />
        <FormField label="Confirmar senha" name="passwordConfirmation" type="password" autoComplete="new-password" minLength={8} />
        <button type="submit" disabled={submitting}>{submitting ? "Enviando…" : "Criar conta"}</button>
      </Form>
    </section>
  );
}
