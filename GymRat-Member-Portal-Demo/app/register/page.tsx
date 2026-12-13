"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Brand } from "@/components/brand";
import { registerDemoMember } from "@/lib/demo-store";

type CreatedAccount = { phone: string; password: string };

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ firstName: "", middleName: "", lastName: "", phone: "", age: "" });
  const [created, setCreated] = useState<CreatedAccount | null>(null);
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!/^09\d{9}$/.test(form.phone)) { setError("Enter an 11-digit Philippine mobile number starting with 09."); return; }
    if (!form.firstName.trim() || !form.lastName.trim() || !form.age || Number(form.age) < 13 || Number(form.age) > 100) { setError("Please complete the required fields and enter a valid age."); return; }
    const result = registerDemoMember({ firstName: form.firstName, middleName: form.middleName, lastName: form.lastName, phone: form.phone, age: Number(form.age) });
    if (!result.ok) { setError(result.error); return; }
    setCreated({ phone: result.member.phone, password: result.member.password });
  }

  if (created) return (
    <main className="page-shell grid min-h-screen place-items-center px-5 py-12"><div className="w-full max-w-lg"><div className="mb-8"><Brand /></div><div className="panel p-8">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300"><CheckCircle2 size={30} /></div><p className="eyebrow mt-6">Demo account created</p><h1 className="mt-2 text-3xl font-black">Welcome to GymRat!</h1><p className="mt-3 text-sm leading-6 text-slate-400">Your account is saved in this browser for the presentation. A real deployed system would save member records in a shared database.</p>
      <div className="mt-6 rounded-2xl border border-gymyellow/30 bg-gymyellow/5 p-5"><p className="text-xs font-bold uppercase tracking-widest text-gymyellow">Your login details</p><p className="mt-2 text-2xl font-black tracking-wide">{created.phone}</p><p className="mt-3 text-xs text-slate-300">Temporary password: <strong>{created.password}</strong> (your last name)</p><p className="mt-3 text-xs text-slate-400">Membership status: PENDING. Admin can activate it from the staff dashboard.</p></div>
      <button onClick={() => router.push("/login")} className="btn-primary mt-6 w-full">Continue to login</button>
    </div></div></main>
  );

  return (
    <main className="page-shell grid min-h-screen place-items-center px-5 py-12"><div className="w-full max-w-xl">
      <div className="mb-8 flex items-center justify-between"><Brand /><Link href="/" className="text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} className="mr-1 inline" /> Home</Link></div>
      <div className="panel p-7 sm:p-9"><p className="eyebrow">Member registration</p><h1 className="mt-3 text-3xl font-black">Create your account</h1><p className="mt-2 text-sm leading-6 text-slate-400">Register with your name, Philippine mobile number, and age. No email address is needed.</p>
        <form onSubmit={submit} className="mt-7 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">First name<input className="field mt-2" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} autoComplete="given-name" required /></label>
          <label className="text-sm font-semibold">Middle name <span className="font-normal text-slate-500">(optional)</span><input className="field mt-2" value={form.middleName} onChange={(e) => update("middleName", e.target.value)} autoComplete="additional-name" /></label>
          <label className="text-sm font-semibold">Last name<input className="field mt-2" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} autoComplete="family-name" required /></label>
          <label className="text-sm font-semibold">Age<input className="field mt-2" type="number" min="13" max="100" value={form.age} onChange={(e) => update("age", e.target.value)} required /></label>
          <label className="text-sm font-semibold sm:col-span-2">Philippine mobile number<input className="field mt-2" inputMode="numeric" autoComplete="tel-national" maxLength={11} value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="09XXXXXXXXX" required /><span className="mt-1 block text-xs font-normal text-slate-500">Your phone number will be your username.</span></label>
          <div className="sm:col-span-2 rounded-xl border border-gymyellow/20 bg-gymyellow/5 p-4 text-xs leading-5 text-slate-300">Your temporary password will be your last name. New accounts start as PENDING until staff activates the membership.</div>
          {error && <p className="sm:col-span-2 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
          <button className="btn-primary sm:col-span-2">Create member account</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">Already registered? <Link href="/login" className="font-bold text-gymyellow hover:underline">Log in</Link></p>
      </div>
    </div></main>
  );
}
