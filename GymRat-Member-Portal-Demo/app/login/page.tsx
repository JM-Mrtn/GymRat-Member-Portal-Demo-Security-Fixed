"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LockKeyhole, UserRound } from "lucide-react";
import { Brand } from "@/components/brand";
import { authenticateDemoMember, DEMO_ADMIN_PASSWORD, DEMO_ADMIN_USERNAME, DEMO_MEMBER_PASSWORD, DEMO_MEMBER_PHONE, saveDemoSession } from "@/lib/demo-store";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"member" | "admin">("member");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function updateIdentifier(value: string) {
    if (value.trim().toLowerCase() === "admin") {
      setIdentifier("admin");
      setRole("admin");
      return;
    }
    setIdentifier(role === "member" ? value.replace(/\D/g, "").slice(0, 11) : value);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (role === "admin") {
      if (identifier.trim().toLowerCase() === DEMO_ADMIN_USERNAME && password === DEMO_ADMIN_PASSWORD) {
        saveDemoSession({ role: "admin" });
        router.push("/admin");
      } else setError("Incorrect demo admin username or password.");
      return;
    }
    const member = authenticateDemoMember(identifier, password);
    if (!member) {
      setError("Phone number or password is incorrect. For the sample account, use 09171234567 / santos.");
      return;
    }
    saveDemoSession({ role: "member", memberId: member.id });
    router.push("/member");
  }

  return (
    <main className="page-shell grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-between"><Brand /><Link href="/" className="text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} className="mr-1 inline" /> Home</Link></div>
        <div className="panel p-7 sm:p-9">
          <p className="eyebrow">Welcome back</p><h1 className="mt-3 text-3xl font-black">Log in to GymRat</h1><p className="mt-2 text-sm leading-6 text-slate-400">Access your member QR, attendance, and fitness progress.</p>
          <div className="mt-7 grid grid-cols-2 rounded-xl bg-black/40 p-1">
            <button type="button" onClick={() => { setRole("member"); setIdentifier(""); setPassword(""); setError(""); }} className={`rounded-lg py-3 text-sm font-bold ${role === "member" ? "bg-gymred text-white" : "text-slate-400"}`}><UserRound className="mr-2 inline" size={16} /> Member</button>
            <button type="button" onClick={() => { setRole("admin"); setIdentifier(""); setPassword(""); setError(""); }} className={`rounded-lg py-3 text-sm font-bold ${role === "admin" ? "bg-gymred text-white" : "text-slate-400"}`}><LockKeyhole className="mr-2 inline" size={16} /> Staff / Admin</button>
          </div>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm font-semibold">{role === "member" ? "Phone number" : "Admin username"}<input className="field mt-2" autoComplete={role === "member" ? "tel" : "username"} inputMode={role === "member" ? "numeric" : "text"} maxLength={role === "member" ? 11 : undefined} value={identifier} onChange={(event) => updateIdentifier(event.target.value)} placeholder={role === "member" ? "09XXXXXXXXX" : "admin"} required /></label>
            <label className="block text-sm font-semibold">Password<input className="field mt-2" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></label>
            {role === "member" ? <p className="text-xs leading-5 text-slate-500">Use the phone number you registered. The temporary password is your last name.</p> : <p className="rounded-lg border border-gymyellow/20 bg-gymyellow/5 p-3 text-xs leading-5 text-slate-300">This is a presentation-only admin account. Do not use these demo credentials for a live gym system.</p>}
            {error && <p className="rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
            <button className="btn-primary w-full">Log in</button>
          </form>
          <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-gymyellow">Demo accounts</p>
            <div className="mt-3 space-y-3 text-xs text-slate-300">
              <div><p className="font-bold text-white">Member</p><p>Phone: <code>09171234567</code> · Password: <code>santos</code></p><button type="button" className="mt-1 text-gymyellow hover:underline" onClick={() => { setRole("member"); setIdentifier(DEMO_MEMBER_PHONE); setPassword(DEMO_MEMBER_PASSWORD); }}>Use sample member account</button></div>
              <div className="border-t border-white/10 pt-3"><p className="font-bold text-white">Admin</p><p>Username: <code>admin</code> · Password: <code>{DEMO_ADMIN_PASSWORD}</code></p><button type="button" className="mt-1 text-gymyellow hover:underline" onClick={() => { setRole("admin"); setIdentifier(DEMO_ADMIN_USERNAME); setPassword(DEMO_ADMIN_PASSWORD); }}>Use sample admin account</button></div>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-slate-400">New to the portal? <Link href="/register" className="font-bold text-gymyellow hover:underline">Create an account</Link></p>
        </div>
      </div>
    </main>
  );
}
