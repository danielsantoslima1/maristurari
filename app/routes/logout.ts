import { redirect } from "react-router";
import { authCookieHeaders, callAuth } from "../server/auth/handler.server";
import type { Route } from "./+types/logout";

export async function action({ request }: Route.ActionArgs) {
  const response = await callAuth(request, "/sign-out", {});
  throw redirect("/entrar", { headers: authCookieHeaders(response) });
}
