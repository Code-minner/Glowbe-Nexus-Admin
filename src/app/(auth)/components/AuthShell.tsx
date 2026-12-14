import type { ReactNode } from "react";
import AuthPanel from "./AuthPanel";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#EEF1F6] px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid w-full max-w-[1080px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] lg:min-h-[640px] lg:grid-cols-2">
        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
          {children}
        </section>
        <AuthPanel />
      </div>
    </main>
  );
}
