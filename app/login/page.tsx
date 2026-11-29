import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Administrator Login",
  description: "Sign in to administer sacrament meeting programs.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center py-10 sm:py-16">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8">
        <p className="eyebrow">Administrator access</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-navy-950">
          Sign in
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Use the authorized bishopric administrator account to manage meeting records.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
