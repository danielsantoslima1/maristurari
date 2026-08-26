export type ServerEnv = Readonly<{
  databaseUrl: string;
  authSecret: string;
  authUrl: string;
  port: number;
}>;

export type ClientEnv = Readonly<{
  appName: string;
}>;

function required(source: NodeJS.ProcessEnv, name: string): string {
  const value = source[name]?.trim();
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export function parseServerEnv(source: NodeJS.ProcessEnv): ServerEnv {
  const authSecret = required(source, "BETTER_AUTH_SECRET");
  if (authSecret.length < 32) {
    throw new Error("Invalid BETTER_AUTH_SECRET: expected at least 32 characters");
  }
  const authUrl = required(source, "BETTER_AUTH_URL");
  const databaseUrl = required(source, "DATABASE_URL");
  const portText = source.PORT?.trim() || "5173";
  const port = Number(portText);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid PORT: expected an integer between 1 and 65535");
  }
  for (const [name, value] of [["BETTER_AUTH_URL", authUrl], ["DATABASE_URL", databaseUrl]] as const) {
    try { new URL(value); } catch { throw new Error(`Invalid ${name}: expected an absolute URL`); }
  }
  return { databaseUrl, authSecret, authUrl, port };
}

export function parseClientEnv(source: NodeJS.ProcessEnv): ClientEnv {
  return { appName: source.PUBLIC_APP_NAME?.trim() || "Maristurari" };
}

let cached: ServerEnv | undefined;
export function getServerEnv(): ServerEnv {
  cached ??= parseServerEnv(process.env);
  return cached;
}
