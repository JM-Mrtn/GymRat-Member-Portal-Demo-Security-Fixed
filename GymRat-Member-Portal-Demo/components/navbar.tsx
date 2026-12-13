import Link from "next/link";
import { Brand } from "@/components/brand";

export function Navbar() {
  return (
    <header className="relative z-20 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="/#features" className="transition hover:text-white">Features</a>
          <a href="/#how-it-works" className="transition hover:text-white">How it works</a>
          <a href="/#location" className="transition hover:text-white">Location</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5 sm:inline-flex">Log in</Link>
          <Link href="/register" className="btn-primary !px-4 !py-2.5">Join portal</Link>
        </div>
      </div>
    </header>
  );
}
