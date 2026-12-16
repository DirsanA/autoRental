import nodemailer from "nodemailer";
import { ENV } from "./env.js";

/**
 * Creates and returns a nodemailer transport.
 * Uses SMTP settings from environment variables.
 */
export function createTransport() {
  const host = ENV.EMAIL_HOST;
  const port = ENV.EMAIL_PORT;
  const user = ENV.EMAIL_USER;
  const pass = ENV.EMAIL_PASSWORD;

  // Falls back to a local no-op transport when SMTP credentials are not configured.
  // For testing: if vars aren't provided, use Ethereal (mock SMTP for local dev)
  if (!host || !port || !user || !pass) {
    if (ENV.NODE_ENV === "production") {
      console.warn("⚠️ SMTP credentials missing in production environment!");
    }
    
    // Fallback: This will return a dummy transport or log a warning if needed
    // In dev, one could use nodemailer.createTestAccount() but that's async.
    // Let's create a null-transport for now if missing.
    return nodemailer.createTransport({
      streamTransport: true,
      newline: 'unix',
      buffer: true
    });
  }

  const parsedPort = parseInt(port, 10);
  return nodemailer.createTransport({
    host,
    port: parsedPort,
    secure: parsedPort === 465, // true for 465, false for others
    auth: {
      user,
      pass,
    },
  });
}

// Reuses one configured mail transport across the application.
export const transport = createTransport();
