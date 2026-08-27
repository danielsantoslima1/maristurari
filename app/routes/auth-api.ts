import { handleAuthRequest } from "../server/auth/handler.server";
import type { Route } from "./+types/auth-api";

export async function loader({ request }: Route.LoaderArgs) {
  return handleAuthRequest(request);
}

export async function action({ request }: Route.ActionArgs) {
  return handleAuthRequest(request);
}
