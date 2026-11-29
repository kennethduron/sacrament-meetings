import bcrypt from "bcryptjs";
import { z } from "zod";

const credentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
});

export async function verifyAdminCredentials(
  credentials: Record<string, unknown>,
): Promise<boolean> {
  const parsed = credentialsSchema.safeParse(credentials);
  if (!parsed.success) {
    console.error("[auth] Credential format invalid.");
    return false;
  }

  const adminEmail = process.env.AUTH_ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.AUTH_ADMIN_PASSWORD_HASH?.trim();
  if (!adminEmail || !passwordHash) {
    console.error("[auth] Required administrator environment variables are missing.");
    return false;
  }

  if (!/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(passwordHash)) {
    console.error("[auth] Administrator password hash format is invalid.");
    return false;
  }

  if (parsed.data.email.toLowerCase() !== adminEmail) {
    console.error("[auth] Administrator email mismatch.");
    return false;
  }

  let matches = false;
  try {
    matches = await bcrypt.compare(parsed.data.password, passwordHash);
  } catch {
    console.error("[auth] Administrator password hash could not be compared.");
  }
  if (!matches) {
    console.error("[auth] Administrator password mismatch.");
  }
  return matches;
}
