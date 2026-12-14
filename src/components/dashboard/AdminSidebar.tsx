"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AcademyIcon,
  HomeIcon,
  InvestmentIcon,
  LogoMark,
  PaymentsIcon,
  SettingsIcon,
  SupportIcon,
  UsersIcon,
} from "@/components/icons";

const menu = [
  { label: "Dashboard", href: "/dashboard", Icon: HomeIcon },
  { label: "Users", href: "/users", Icon: UsersIcon },
  { label: "Payments", href: "/payments", Icon: PaymentsIcon },
  { label: "Investments", href: "/investments", Icon: InvestmentIcon },
  { label: "Academy", href: "/academy", Icon: AcademyIcon },
] as const;

const management = [
  { label: "Support", href: "/support", Icon: SupportIcon },
  { label: "Settings", href: "/settings", Icon: SettingsIcon },
] as const;

export default function AdminSidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  function logout() {
    onClose();
    router.push("/login");
  }

  return (
    <aside
      className={`fixed top-0 left-0 z-50 flex h-full w-[228px] shrink-0 flex-col bg-brand px-4 pb-6 pt-6 text-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 lg:pt-6 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="mb-7 flex h-11 items-center justify-between px-2">
        <Link href="/dashboard" className="text-white" onClick={onClose}>
          <LogoMark className="h-7 w-auto" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg p-1.5 text-white/80 lg:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <p className="mb-2 px-3 text-[10px] font-medium tracking-[0.16em] text-white/45">MENU</p>
      <nav className="space-y-2">
        {menu.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                active ? "bg-white font-medium text-[#1B2838]" : "text-[#9DA9BB] hover:bg-white/10"
              }`}
            >
              {active ? (
                <span
                  aria-hidden
                  className="absolute -left-4 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-white"
                />
              ) : null}
              <item.Icon size={20} className="shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <p className="mb-2 mt-7 px-3 text-[10px] font-medium tracking-[0.16em] text-white/45">
        MANAGEMENT
      </p>
      <nav className="space-y-2">
        {management.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                active ? "bg-white font-medium text-[#1B2838]" : "text-[#9DA9BB] hover:bg-white/10"
              }`}
            >
              {active ? (
                <span
                  aria-hidden
                  className="absolute -left-4 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-white"
                />
              ) : null}
              <item.Icon size={20} className="shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={logout}
        className="mt-auto rounded-lg px-3 py-2 text-left text-[13px] text-[#9DA9BB] hover:bg-white/10"
      >
        Log out
      </button>
    </aside>
  );
}
