"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, CalendarDays, LogOut, QrCode, Scale, ShieldCheck, Clock3 } from "lucide-react";
import { Brand } from "@/components/brand";
import { getDemoStore, getDemoSession, saveDemoSession, saveDemoStore, type DemoMember, type WeightEntry } from "@/lib/demo-store";

export function MemberDashboard() {
  const router = useRouter();
  const session = getDemoSession();
  const [profile, setProfile] = useState<DemoMember | null>(() => {
    if (!session || session.role !== "member") return null;
    return getDemoStore().members.find((member) => member.id === session.memberId) || null;
  });
  const [weights, setWeights] = useState<WeightEntry[]>(() => profile?.weights.slice().sort((a, b) => b.recordedAt.localeCompare(a.recordedAt)) || []);
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showQr, setShowQr] = useState(false);

  const chartData = useMemo(() => weights.slice().reverse().map((item) => ({ ...item, label: new Date(item.recordedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }) })), [weights]);
  const attendance = useMemo(() => {
    if (!profile) return [];
    return getDemoStore().attendance.filter((entry) => entry.memberId === profile.id).sort((a, b) => b.scannedAt.localeCompare(a.scannedAt)).slice(0, 5);
  }, [profile]);

  function addWeight(event: React.FormEvent) {
    event.preventDefault();
    if (!profile || !weight) return;
    const value = Number(weight);
    if (!Number.isFinite(value) || value < 20 || value > 500) { setError("Enter a valid weight between 20 and 500 kg."); return; }
    const store = getDemoStore();
    const member = store.members.find((item) => item.id === profile.id);
    if (!member) return;
    member.weights.push({ id: `weight-${Date.now()}`, weightKg: value, recordedAt: new Date().toISOString() });
    saveDemoStore(store);
    setProfile({ ...member });
    setWeights(member.weights.slice().sort((a, b) => b.recordedAt.localeCompare(a.recordedAt)));
    setWeight(""); setError(""); setNotice("Weight entry saved in this browser.");
  }

  function logout() { saveDemoSession(null); router.replace("/"); }

  if (!profile) return <div className="page-shell grid min-h-screen place-items-center text-sm text-slate-400">Member profile not found. Please log in again.</div>;
  const expiry = profile.membershipExpiresAt ? new Date(profile.membershipExpiresAt).toLocaleDateString() : "Not set";
  const latestWeight = weights.length ? `${weights[0].weightKg.toFixed(1)} kg` : "No entry yet";
  const statusTone = profile.membershipStatus === "ACTIVE" ? "bg-emerald-400/10 text-emerald-300" : profile.membershipStatus === "PENDING" ? "bg-amber-400/10 text-amber-200" : "bg-red-400/10 text-red-200";

  return (
    <main className="page-shell min-h-screen">
      <header className="border-b border-white/10 bg-black/20"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><Brand /><button onClick={logout} className="btn-secondary !px-4 !py-2"><LogOut size={16} /> Sign out</button></div></header>
      <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8">
        <div className="mb-6"><p className="eyebrow">Member dashboard</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">Welcome, {profile.firstName}.</h1><p className="mt-2 text-sm text-slate-400">Your membership, attendance QR, and fitness progress in one place.</p></div>
        <div className="mb-6 rounded-xl border border-gymyellow/20 bg-gymyellow/5 p-4 text-xs leading-5 text-slate-300"><strong className="text-gymyellow">Presentation demo:</strong> Changes are saved in this browser only. Use the preloaded sample member account when demonstrating across two devices.</div>
        <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <section className="panel p-6"><div className="flex items-center justify-between"><div><p className="eyebrow">Your login phone number</p><p className="mt-2 text-2xl font-black">{profile.phone}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${statusTone}`}>{profile.membershipStatus}</span></div><div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-xl bg-black/30 p-4"><p className="text-xs text-slate-500">Member</p><p className="mt-1 font-bold">{profile.firstName} {profile.lastName}</p></div><div className="rounded-xl bg-black/30 p-4"><p className="text-xs text-slate-500">Membership expiry</p><p className="mt-1 font-bold">{expiry}</p></div></div><div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={15} className="text-gymyellow" /> Your QR code is unique to this account. Do not share it.</div></section>
          <section className="panel flex flex-col items-center p-6 text-center"><div className="flex w-full items-center justify-between"><div className="text-left"><p className="eyebrow">Personal attendance QR</p><h2 className="mt-2 text-xl font-black">Your member QR</h2></div><QrCode size={24} className="text-gymyellow" /></div>
            {showQr ? <><div className="mt-6 rounded-2xl bg-white p-4"><QRCodeSVG value={profile.qrToken} size={210} level="H" includeMargin /></div><p className="mt-4 max-w-sm text-xs leading-5 text-slate-400">Staff scan this code to record time-in and time-out. The same QR is blocked for 30 seconds after a scan.</p><button type="button" onClick={() => setShowQr(false)} className="btn-secondary mt-4">Hide QR code</button></> : <div className="mt-7 flex w-full flex-col items-center rounded-2xl border border-dashed border-white/15 bg-black/20 p-7"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-gymred/15 text-gymyellow"><QrCode size={32} /></div><p className="mt-4 text-sm font-semibold">Your personal QR is ready</p><p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">Open it when you arrive and show it to the front desk staff.</p><button type="button" onClick={() => setShowQr(true)} className="btn-primary mt-5">Open my QR code</button></div>}
          </section>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[.7fr_1.3fr]">
          <section className="panel p-6"><div className="flex items-center gap-3"><div className="rounded-xl bg-gymred/15 p-3 text-gymyellow"><Scale size={22} /></div><div><p className="eyebrow">Body weight</p><p className="text-2xl font-black">{latestWeight}</p></div></div><form onSubmit={addWeight} className="mt-6 space-y-3"><label className="block text-sm font-semibold">Add current weight (kg)<input className="field mt-2" type="number" min="20" max="500" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 68.5" required /></label><button className="btn-primary w-full">Save weight</button></form>{notice && <p className="mt-3 text-sm text-emerald-300">{notice}</p>}{error && <p className="mt-3 text-sm text-red-300">{error}</p>}<p className="mt-5 text-xs leading-5 text-slate-500">Weight entries are demo records saved in this browser. They are self-reported and are not a medical assessment.</p></section>
          <section className="panel p-6"><div className="flex items-center justify-between"><div><p className="eyebrow">Your progress</p><h2 className="mt-2 text-xl font-black">Weight history</h2></div><Activity className="text-gymyellow" /></div>{chartData.length > 1 ? <div className="mt-5 h-64 w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e11d2e" stopOpacity={0.35} /><stop offset="95%" stopColor="#e11d2e" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#34363d" /><XAxis dataKey="label" stroke="#8b929e" fontSize={11} /><YAxis stroke="#8b929e" fontSize={11} domain={["dataMin - 2", "dataMax + 2"]} /><Tooltip contentStyle={{ background: "#17191e", border: "1px solid #3a3d45", borderRadius: 12 }} /><Area type="monotone" dataKey="weightKg" stroke="#e11d2e" strokeWidth={3} fill="url(#weightFill)" /></AreaChart></ResponsiveContainer></div> : <div className="mt-6 grid h-48 place-items-center rounded-xl border border-dashed border-white/10 text-center"><div><CalendarDays className="mx-auto text-gymyellow" /><p className="mt-3 text-sm font-semibold">Add at least two entries</p><p className="mt-1 text-xs text-slate-500">Your weight trend will appear here.</p></div></div>}<div className="mt-5 space-y-2">{weights.slice(0, 5).map((item) => <div key={item.id} className="flex items-center justify-between border-b border-white/5 py-2 text-sm"><span className="text-slate-400">{new Date(item.recordedAt).toLocaleDateString()}</span><span className="font-bold">{item.weightKg.toFixed(1)} kg</span></div>)}</div></section>
        </div>
        <section className="panel mt-6 p-6"><div className="flex items-center justify-between"><div><p className="eyebrow">Recent visits</p><h2 className="mt-1 text-xl font-black">Attendance history</h2></div><Clock3 className="text-gymyellow" /></div><div className="mt-4 space-y-3">{attendance.map((entry) => <div key={entry.id} className="flex items-center justify-between border-b border-white/5 pb-3 text-sm"><span className="text-slate-400">{new Date(entry.scannedAt).toLocaleString()}</span><span className={`rounded-full px-3 py-1 text-xs font-black ${entry.action === "IN" ? "bg-emerald-400/10 text-emerald-300" : "bg-gymred/10 text-red-200"}`}>{entry.action === "IN" ? "TIME IN" : "TIME OUT"}</span></div>)}{attendance.length === 0 && <p className="py-6 text-sm text-slate-500">No attendance records yet.</p>}</div></section>
      </div>
    </main>
  );
}
