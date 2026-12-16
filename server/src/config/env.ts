import dotenv from "dotenv";

// Loads environment variables before any config consumers read process.env.
dotenv.config();

function parseOrigins(raw: string | undefined, fallback: string): string[] {
  const source = raw && raw.trim() ? raw : fallback;
  const parsed = source
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  return parsed.length > 0 ? Array.from(new Set(parsed)) : [fallback];
}

const frontendOrigins = parseOrigins(
  process.env.FRONTEND_URL,
  "http://localhost:3000",
);

const betterAuthUrl = (
  process.env.BETTER_AUTH_URL ||
  `http://localhost:${process.env.PORT || 5000}`
)
  .trim()
  .replace(/\/+$/, "");

// Centralizes runtime configuration and applies safe local defaults where possible.
export const ENV = {
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
  DATABASE_URL: process.env.DATABASE_URL,

  // better-auth
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET || "",
  BETTER_AUTH_URL: betterAuthUrl,

  // Frontend origins (primary URL for links + list for CORS/Socket.IO/trustedOrigins)
  FRONTEND_URL: frontendOrigins[0]!,
  FRONTEND_ORIGINS: frontendOrigins,

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",

  // email (supports both SMTP_* and EMAIL_* variable names)
  EMAIL_HOST: process.env.SMTP_HOST || process.env.EMAIL_HOST,
  EMAIL_PORT: process.env.SMTP_PORT || process.env.EMAIL_PORT,
  EMAIL_USER: process.env.SMTP_USER || process.env.EMAIL_USER,
  EMAIL_PASSWORD: process.env.SMTP_PASS || process.env.EMAIL_PASSWORD,

  // Chapa
  CHAPA_SECRET_KEY: process.env.CHAPA_SECRET_KEY || "",
  CHAPA_PUBLIC_KEY: process.env.CHAPA_PUBLIC_KEY || "",
  CHAPA_BASE_URL: process.env.CHAPA_BASE_URL || "https://api.chapa.co",
};
