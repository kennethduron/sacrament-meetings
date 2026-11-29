"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="button button-primary min-h-12 w-full justify-center text-base" disabled={pending} type="submit">
      {pending ? pendingLabel : label}
    </button>
  );
}
