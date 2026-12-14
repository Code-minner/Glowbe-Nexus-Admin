"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);

    // UI-only for now. Wire to admin reset API next.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPending(false);
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <h1 className="font-dm text-[28px] font-bold tracking-tight text-foreground sm:text-[32px]">
        Reset your password
      </h1>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">
        We&apos;ll email a reset link to your work address. It expires in 1 hour and signs you out
        everywhere once used.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-foreground">Work email</span>
          <input
            required
            name="email"
            type="email"
            autoComplete="username"
            defaultValue="tolu.bakare@glowbenexus.com"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand"
          />
        </label>

        {error ? <p className="text-[13px] text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-70"
        >
          {pending ? "Sending..." : "Send reset link"}
        </button>
      </form>

      <div className="mt-6">
        <Link href="/login" className="text-[13px] font-medium text-[#3B5BDB]">
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
