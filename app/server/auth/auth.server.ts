import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins";
import { getPool } from "../db/pool.server";
import { getServerEnv } from "../env.server";

function createAuth() {
  const env = getServerEnv();
  return betterAuth({
    database: getPool(),
    secret: env.authSecret,
    baseURL: env.authUrl,
    trustedOrigins: [env.authUrl],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
      autoSignIn: false,
    },
    plugins: [
      twoFactor({
        issuer: "Maristurari",
        skipVerificationOnEnable: false,
      }),
    ],
    advanced: { database: { joins: true } },
  });
}

type AuthInstance = ReturnType<typeof createAuth>;
let instance: AuthInstance | undefined;

export function getAuth(): AuthInstance {
  return (instance ??= createAuth());
}
