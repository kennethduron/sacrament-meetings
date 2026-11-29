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
    if (process.env.NODE_ENV === "development") {
      console.error("Admin credential format invalid.");
    }
    return false;
  }

  const adminEmail = process.env.AUTH_ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = process.env.AUTH_ADMIN_PASSWORD_HASH?.trim();
  if (!adminEmail || !passwordHash) {
    if (process.env.NODE_ENV === "development") {
      console.error("Admin credential environment variables are missing.");
    }
    return false;
  }

  if (parsed.data.email.toLowerCase() !== adminEmail) {
    if (process.env.NODE_ENV === "development") {
      console.error("Admin credential email does not match.");
    }
    return false;
  }

  const matches = await bcrypt.compare(parsed.data.password, passwordHash);
  if (!matches && process.env.NODE_ENV === "development") {
    console.error(
      `Admin credential password does not match (received length ${parsed.data.password.length}).`,
    );
  }
  return matches;
}
