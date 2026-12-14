"use client";

import { FormEvent, useState } from "react";

export default function AcceptInviteForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") || "");
    const confirm = String(form.get("confirmPassword") || "");

    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setPending(true);
    // UI-only for now. Wire to invite + 2FA setup next.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPending(false);
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <span className="inline-flex items-center rounded-full bg-[#E8F8EF] px-3 py-1 text-[12px] font-medium text-[#1B7A45]">
        Invited by Dr. Tokit Ayodaji · Admin role
      </span>

      <h1 className="mt-4 font-dm text-[28px] font-bold tracking-tight text-foreground sm:text-[32px]">
        Set up your admin account
      </h1>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">
        Create a password, then you&apos;ll set up two-factor authentication.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-foreground">Work email</span>
          <input
            name="email"
            type="email"
            readOnly
            defaultValue="amaka.okafor@glowbenexus.com"
            className="w-full cursor-default rounded-xl border border-line bg-[#F7F8FA] px-4 py-3 text-sm text-foreground outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-foreground">Create password</span>
          <input
            required
            name="password"
            type="password"
            autoComplete="new-password"
            defaultValue="password"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-foreground">
            Confirm password
          </span>
          <input
            required
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            defaultValue="password"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand"
          />
        </label>

        {error ? <p className="text-[13px] text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-70"
        >
          {pending ? "Continuing..." : "Continue to 2FA setup"}
        </button>
      </form>
    </div>
  );
}
