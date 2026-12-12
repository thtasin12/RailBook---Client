import "dotenv/config";

const port = Number(process.env.PORT ?? 4000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT configuration.");
}

const nodeEnv = process.env.NODE_ENV ?? "development";

const mongoUri = process.env.MONGODB_URI

if(!mongoUri) {
  throw new Error("MONGODB_URI is not configured.")
}

if (!["development", "test", "production"].includes(nodeEnv)) {
  throw new Error("Invalid NODE_ENV configuration.");
}

export const env = {
  PORT: port,
  NODE_ENV: nodeEnv,
  WEB_ORIGIN: process.env.WEB_ORIGIN ?? "http://localhost:3000",
  MONGODB_URI: mongoUri,
} as const;
