import type { ReactNode } from "react";
import Link from "next/link";
import { signOut } from "@/auth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="page-shell flex min-h-16 items-center justify-between gap-4">
          <p className="font-semibold text-navy-950">Meeting administration</p>
          <div className="flex items-center gap-3">
            <Link className="inline-link" href="/meetings">
              View public meetings
            </Link>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button className="button button-secondary" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="page-shell py-10" id="main-content">
        {children}
      </main>
    </div>
  );
}
