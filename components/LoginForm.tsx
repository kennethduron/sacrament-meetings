"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

export default function LoginForm() {
  const [errorMessage, formAction] = useActionState(authenticate, "");

  return (
    <form action={formAction} className="space-y-5" aria-describedby={errorMessage ? "login-error" : undefined}>
      <div>
        <label className="mb-2 block text-sm font-semibold text-navy-950" htmlFor="email">
          Email
        </label>
        <input
          autoComplete="email"
          className="block min-h-12 w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none placeholder:text-slate-500 focus:border-navy-700 focus:ring-4 focus:ring-navy-100"
          id="email"
          name="email"
          placeholder="admin@example.com"
          required
          type="email"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold text-navy-950" htmlFor="password">
          Password
        </label>
        <input
          autoComplete="current-password"
          className="block min-h-12 w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none placeholder:text-slate-500 focus:border-navy-700 focus:ring-4 focus:ring-navy-100"
          id="password"
          maxLength={128}
          minLength={8}
          name="password"
          placeholder="Enter your password"
          required
          type="password"
        />
      </div>
      {errorMessage && (
        <p id="login-error" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900" role="alert">
          {errorMessage}
        </p>
      )}
      <SubmitButton label="Sign in" pendingLabel="Signing in..." />
    </form>
  );
}
