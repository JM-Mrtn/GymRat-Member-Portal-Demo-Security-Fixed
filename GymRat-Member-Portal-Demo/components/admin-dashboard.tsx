"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, Clock3, LogOut, Users, UserCheck, RefreshCw, Save, Database, RotateCcw } from "lucide-react";
import { Brand } from "@/components/brand";
import { QRScanner } from "@/components/qr-scanner";
import { getDemoSession, getDemoStore, getManilaDateKey, recordDemoScan, resetDemoStore, saveDemoSession, saveDemoStore, type DemoMember, type DemoStore, type MembershipStatus } from "@/lib/demo-store";

type MemberEdit = { status: MembershipStatus; expires: string };

function getAnalytics(store: DemoStore) {
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const checkIns = store.attendance.filter((entry) => entry.action === "IN" && new Date(entry.scannedAt).getTime() >= cutoff);
  const byHour = Array.from({ length: 24 }, (_, hour) => ({ hour: `${String(hour).padStart(2, "0")}:00`, visits: 0 }));
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const byDay = dayNames.map((day) => ({ day, visits: 0 }));
  checkIns.forEach((entry) => {
    const date = new Date(entry.scannedAt);
    byHour[date.getHours()].visits += 1;
    byDay[date.getDay()].visits += 1;
  });
  return { byHour, byDay, totalCheckIns: checkIns.length };
}

export function AdminDashboard() {
  const router = useRouter();
  const [store, setStore] = useState<DemoStore | null>(null);
  const [search, setSearch] = useState("");
  const [edits, setEdits] = useState<Record<string, MemberEdit>>({});
  const [scanMessage, setScanMessage] = useState("");
  const [scanError, setScanError] = useState(false);

  function load() {
    const next = getDemoStore();
    setStore(next);
    setEdits((current) => {
      const updated = { ...current };
      next.members.forEach((member) => {
        if (!updated[member.id]) updated[member.id] = { status: member.membershipStatus, expires: member.membershipExpiresAt ? new Date(member.membershipExpiresAt).toISOString().slice(0, 10) : "" };
      });
      return updated;
    });
  }

  useEffect(() => { load(); }, []);

  async function handleScan(token: string) {
    setScanError(false);
    setScanMessage("Checking member QR...");
    const result = recordDemoScan(token);
    if (!result.ok) {
      setScanError(true);
      if (result.reason === "duplicate") setScanMessage(`Duplicate scan blocked. Please wait ${result.retryAfterSeconds} seconds before scanning this QR again.`);
      else if (result.reason === "inactive") setScanMessage(`${result.member?.firstName ?? "Member"} is not active or the membership has expired. Ask staff to check the membership status.`);
      else setScanMessage("QR code not recognized on this browser. For a two-device demo, use one of the preloaded sample accounts.");
      return;
    }
    setScanMessage(`${result.action === "IN" ? "TIME IN" : "TIME OUT"} recorded for ${result.member.firstName} ${result.member.lastName} (${result.member.phone}) at ${new Date(result.scannedAt).toLocaleTimeString()}.`);
    load();
  }

  function saveMember(member: DemoMember) {
    if (!store) return;
    const edit = edits[member.id];
    if (!edit) return;
    const next = getDemoStore();
    const target = next.members.find((item) => item.id === member.id);
    if (!target) return;
    target.membershipStatus = edit.status;
    target.membershipExpiresAt = edit.expires ? new Date(`${edit.expires}T23:59:59`).toISOString() : null;
    saveDemoStore(next);
    setStore(next);
    setScanError(false);
    setScanMessage(`Membership updated for ${target.firstName} ${target.lastName}.`);
  }

  function logout() { saveDemoSession(null); router.replace("/"); }

  function resetData() {
    if (!window.confirm("Reset this browser's demo data to the original sample accounts and attendance history?")) return;
    const next = resetDemoStore();
    setStore(next);
    setEdits(Object.fromEntries(next.members.map((member) => [member.id, { status: member.membershipStatus, expires: member.membershipExpiresAt ? new Date(member.membershipExpiresAt).toISOString().slice(0, 10) : "" }])));
    setScanMessage("Demo data has been reset to the original sample records.");
    setScanError(false);
  }

  const members = store?.members ?? [];
  const attendance = store?.attendance ?? [];
  const filteredMembers = useMemo(() => members.filter((member) => `${member.firstName} ${member.middleName} ${member.lastName} ${member.phone}`.toLowerCase().includes(search.toLowerCase())), [members, search]);
  const analytics = useMemo(() => store ? getAnalytics(store) : { byHour: [], byDay: [], totalCheckIns: 0 }, [store]);
  const today = getManilaDateKey(new Date());
  const todayAttendance = attendance.filter((entry) => getManilaDateKey(new Date(entry.scannedAt)) === today);
  const currentlyInside = members.filter((member) => {
    const latest = attendance.filter((entry) => entry.memberId === member.id && getManilaDateKey(new Date(entry.scannedAt)) === today).sort((a, b) => b.scannedAt.localeCompare(a.scannedAt))[0];
    return latest?.action === "IN";
  }).length;
  const activeMembers = members.filter((member) => member.membershipStatus === "ACTIVE").length;
  const recentAttendance = attendance.slice().sort((a, b) => b.scannedAt.localeCompare(a.scannedAt)).slice(0, 10);

  if (!store) return <div className="page-shell grid min-h-screen place-items-center text-sm text-slate-400">Loading staff dashboard...</div>;

  return (
    <main className="page-shell min-h-screen">
      <header className="border-b border-white/10 bg-black/20"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><div className="flex items-center gap-4"><Brand /><span className="hidden rounded-full border border-gymyellow/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gymyellow sm:inline">Staff console</span></div><div className="flex flex-wrap items-center gap-2"><button onClick={load} className="btn-secondary !px-3 !py-2"><RefreshCw size={15} /> Refresh</button><button onClick={resetData} className="btn-secondary !px-3 !py-2"><RotateCcw size={15} /> Reset demo</button><button onClick={logout} className="btn-secondary !px-3 !py-2"><LogOut size={15} /> Sign out</button></div></div></header>
      <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8">
        <div className="mb-6"><p className="eyebrow">Gym operations</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">Admin dashboard</h1><p className="mt-2 text-sm text-slate-400">Scan members, monitor attendance, and manage membership status.</p></div>
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-gymyellow/20 bg-gymyellow/5 p-4 text-xs leading-5 text-slate-300"><Database size={18} className="mt-0.5 shrink-0 text-gymyellow" /><p><strong className="text-gymyellow">Presentation demo mode:</strong> Member and attendance data are saved in this browser only. Analytics include synthetic sample visits to demonstrate the reporting screens. Use the preloaded sample member on a second device for QR scanning.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[{ label: "Total members", value: members.length, icon: Users }, { label: "Active members", value: activeMembers, icon: UserCheck }, { label: "Today's scans", value: todayAttendance.length, icon: Activity }, { label: "Currently inside", value: currentlyInside, icon: Clock3 }].map((item) => { const Icon = item.icon; return <div key={item.label} className="panel p-5"><div className="flex items-center justify-between"><p className="text-sm text-slate-400">{item.label}</p><Icon size={19} className="text-gymyellow" /></div><p className="mt-3 text-3xl font-black">{item.value}</p></div>; })}</div>
        <section className="panel mt-6 p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="eyebrow">Traffic analytics</p><h2 className="mt-1 text-xl font-black">Peak gym hours and days</h2><p className="mt-1 text-xs text-slate-500">Illustrative sample attendance over the last 30 days.</p></div><div className="text-right"><p className="text-xs text-slate-500">Sample check-ins</p><p className="text-2xl font-black">{analytics.totalCheckIns}</p></div></div>
          <div className="mt-6 grid gap-8 lg:grid-cols-2"><div><p className="mb-3 text-sm font-bold">Visits by hour</p><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={analytics.byHour}><CartesianGrid strokeDasharray="3 3" stroke="#34363d" /><XAxis dataKey="hour" stroke="#8b929e" fontSize={10} interval={3} /><YAxis stroke="#8b929e" fontSize={10} allowDecimals={false} /><Tooltip contentStyle={{ background: "#17191e", border: "1px solid #3a3d45", borderRadius: 12 }} /><Bar dataKey="visits" fill="#e11d2e" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
            <div><p className="mb-3 text-sm font-bold">Visits by day</p><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={analytics.byDay}><CartesianGrid strokeDasharray="3 3" stroke="#34363d" /><XAxis dataKey="day" stroke="#8b929e" fontSize={11} /><YAxis stroke="#8b929e" fontSize={10} allowDecimals={false} /><Tooltip contentStyle={{ background: "#17191e", border: "1px solid #3a3d45", borderRadius: 12 }} /><Bar dataKey="visits" fill="#facc15" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
          </div><p className="mt-3 flex items-center gap-2 text-xs text-slate-500"><Activity size={14} className="text-gymyellow" /> Sample chart values are illustrative and are not actual GymRat attendance data.</p>
        </section>
        <div className="mt-6 grid gap-5 xl:grid-cols-[.95fr_1.05fr]">
          <section className="panel p-6"><QRScanner onScan={handleScan} />{scanMessage && <div className={`mt-4 rounded-xl border p-4 text-sm leading-6 ${scanError ? "border-amber-300/30 bg-amber-300/10 text-amber-100" : "border-emerald-300/30 bg-emerald-300/10 text-emerald-100"}`}>{scanMessage}</div>}</section>
          <section className="panel p-6"><div className="flex items-center justify-between"><div><p className="eyebrow">Latest activity</p><h2 className="mt-1 text-xl font-black">Attendance log</h2></div><Activity className="text-gymyellow" /></div><div className="mt-5 space-y-3">{recentAttendance.map((entry) => { const member = members.find((item) => item.id === entry.memberId); return <div key={entry.id} className="flex items-center justify-between gap-3 border-b border-white/5 pb-3"><div><p className="text-sm font-bold">{member ? `${member.firstName} ${member.lastName}` : "Member"}</p><p className="mt-1 text-xs text-slate-500">{member?.phone ?? ""} {new Date(entry.scannedAt).toLocaleString()}</p></div><span className={`rounded-full px-3 py-1 text-xs font-black ${entry.action === "IN" ? "bg-emerald-400/10 text-emerald-300" : "bg-gymred/10 text-red-200"}`}>{entry.action === "IN" ? "TIME IN" : "TIME OUT"}</span></div>; })}{recentAttendance.length === 0 && <p className="py-10 text-center text-sm text-slate-500">No scans recorded yet.</p>}</div></section>
        </div>
        <section className="panel mt-6 overflow-hidden"><div className="flex flex-col gap-4 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow">Member directory</p><h2 className="mt-1 text-xl font-black">Manage members</h2></div><input className="field max-w-sm" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or phone number" /></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-black/20 text-xs uppercase tracking-wider text-slate-500"><tr><th className="px-6 py-4">Member</th><th className="px-6 py-4">Phone</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Expires</th><th className="px-6 py-4">Action</th></tr></thead><tbody>{filteredMembers.map((member) => { const edit = edits[member.id] || { status: member.membershipStatus, expires: member.membershipExpiresAt ? new Date(member.membershipExpiresAt).toISOString().slice(0, 10) : "" }; return <tr key={member.id} className="border-t border-white/5"><td className="px-6 py-4"><p className="font-bold">{member.firstName} {member.middleName} {member.lastName}</p><p className="mt-1 text-xs text-slate-500">Age {member.age}</p></td><td className="px-6 py-4 text-slate-300">{member.phone}</td><td className="px-6 py-4"><select className="field !w-36 !py-2" value={edit.status} onChange={(e) => setEdits((current) => ({ ...current, [member.id]: { ...edit, status: e.target.value as MembershipStatus } }))}><option value="ACTIVE">Active</option><option value="SUSPENDED">Suspended</option><option value="PENDING">Pending</option></select></td><td className="px-6 py-4"><input className="field !w-40 !py-2" type="date" value={edit.expires} onChange={(e) => setEdits((current) => ({ ...current, [member.id]: { ...edit, expires: e.target.value } }))} /></td><td className="px-6 py-4"><button onClick={() => saveMember(member)} className="btn-secondary !px-3 !py-2"><Save size={14} /> Save</button></td></tr>; })}{filteredMembers.length === 0 && <tr><td colSpan={5} className="px-6 py-10 text-center text-slate-500">No members found.</td></tr>}</tbody></table></div>
          <p className="border-t border-white/10 px-6 py-4 text-xs text-slate-500">A blank expiry date means no expiry date is recorded. New demo registrations start as PENDING; activate them here to allow QR scans.</p>
        </section>
      </div>
    </main>
  );
}
