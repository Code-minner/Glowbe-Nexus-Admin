"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeOffIcon } from "@/components/icons";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);

    // UI-only for now. Wire to admin auth API next.
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPending(false);
    router.push("/login/2fa");
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <h1 className="font-dm text-[28px] font-bold tracking-tight text-foreground sm:text-[32px]">
        Welcome back
      </h1>
      <p className="mt-2 text-[14px] text-muted">Sign in with your Glowbe Nexus staff account</p>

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

        <label className="block">
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-foreground">Password</span>
            <Link href="/forgot-password" className="text-[13px] font-medium text-[#3B5BDB]">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              required
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              defaultValue="password"
              className="w-full rounded-xl border border-line bg-white px-4 py-3 pr-11 text-sm text-foreground outline-none transition focus:border-brand"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center text-muted"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </label>

        {error ? <p className="text-[13px] text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-70"
        >
          {pending ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="mt-8 text-[12px] leading-relaxed text-muted">
        Access is for authorized staff only. All sign-ins are logged with device and IP. Need access?
        Ask a Super Admin to invite you.
      </p>
    </div>
  );
}
