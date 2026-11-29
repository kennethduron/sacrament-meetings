import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "@/auth.config";
import { verifyAdminCredentials } from "@/lib/admin-auth";

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Bishopric Administrator",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const passwordMatches = await verifyAdminCredentials(credentials);
        if (!passwordMatches) return null;

        const adminEmail = process.env.AUTH_ADMIN_EMAIL?.trim().toLowerCase();

        return {
          id: "bishopric-administrator",
          email: adminEmail,
          name: "Bishopric Administrator",
        };
      },
    }),
  ],
});
