import { connectDB } from "@/lib/db";

/**
 * Shared DB bootstrap for API route handlers.
 * Keeping this as a helper allows consistent future improvements (timeouts, logging, etc.)
 * without touching every API route handler file under `app/api/`.
 */
export async function ensureDb() {
  return connectDB();
}


