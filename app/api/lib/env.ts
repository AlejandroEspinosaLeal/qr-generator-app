import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  const isBuild = process.env.npm_lifecycle_event === "build";

  if (!value && process.env.NODE_ENV === "production" && !isBuild) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value ?? "";
}

export const env = {
  appId: required("APP_ID"),
  appSecret: required("APP_SECRET"),
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL"),
};
