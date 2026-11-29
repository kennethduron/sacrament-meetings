import type { NextAuthConfig } from "next-auth";

export function isProtectedMeetingPath(pathname: string): boolean {
  return (
    pathname === "/meetings/new" ||
    /^\/meetings\/[1-9]\d*\/edit\/?$/.test(pathname)
  );
}

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const isProtected = isProtectedMeetingPath(nextUrl.pathname);

      if (isProtected) {
        if (isLoggedIn) return true;
        const loginUrl = new URL("/login", nextUrl.origin);
        loginUrl.searchParams.set("callbackUrl", nextUrl.pathname);
        return Response.redirect(loginUrl);
      }

      if (isLoggedIn && nextUrl.pathname === "/login") {
        return Response.redirect(new URL("/meetings/new", nextUrl.origin));
      }

      return true;
    },
  },
} satisfies NextAuthConfig;
