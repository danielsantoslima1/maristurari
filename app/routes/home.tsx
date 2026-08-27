import { useLoaderData } from "react-router";
import { getAuthenticatedUserName, PublicHomeHeader } from "../components/public-home-header";
import { getAuth } from "../server/auth/auth.server";
import type { Route } from "./+types/home";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getAuth().api.getSession({ headers: request.headers });
  return { authenticatedUserName: getAuthenticatedUserName(session) };
}

export default function Home() {
  const { authenticatedUserName } = useLoaderData<typeof loader>();

  return (
    <>
      <PublicHomeHeader authenticatedUserName={authenticatedUserName} />
      <div className="home-content" />
    </>
  );
}
