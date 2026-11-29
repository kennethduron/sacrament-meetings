"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";

export default function LoginForm() {
  const [errorMessage, formAction] = useActionState(authenticate, "");

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-navy-950" htmlFor="email">
          Email
        </label>
        <input
          autoComplete="email"
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
          id="email"
          name="email"
          required
          type="email"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-navy-950" htmlFor="password">
          Password
        </label>
        <input
          autoComplete="current-password"
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2"
          id="password"
          maxLength={128}
          minLength={8}
          name="password"
          required
          type="password"
        />
      </div>
      {errorMessage && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {errorMessage}
        </p>
      )}
      <SubmitButton label="Sign in" pendingLabel="Signing in..." />
    </form>
  );
}
