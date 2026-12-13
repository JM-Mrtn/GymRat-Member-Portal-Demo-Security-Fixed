import Link from "next/link";
import { ArrowRight, BarChart3, CalendarCheck, QrCode, ShieldCheck, UserRound, Scale, Smartphone, Clock3 } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { BranchPhoto } from "@/components/branch-photo";

const features = [
  { icon: QrCode, title: "Fast QR check-in", text: "Each member gets a personal QR code. Staff scan once for time-in and again for time-out, with a 30-second duplicate-scan lock." },
  { icon: UserRound, title: "Member records", text: "Keep member contact details, membership status, and expiration dates in one organized directory." },
  { icon: Scale, title: "Weight progress", text: "Members can log their weight over time and view a simple progress chart inside their own account." },
  { icon: BarChart3, title: "Attendance insights", text: "Review sample daily visits and identify the busiest hours and days." },
  { icon: CalendarCheck, title: "Membership tracking", text: "See active, pending, and suspended accounts so staff can manage access more consistently." },
  { icon: ShieldCheck, title: "Separate staff access", text: "Admin tools are separated from member accounts, keeping scanning and member management staff-only." },
];

export default function HomePage() {
  return (
    <main className="page-shell overflow-hidden">
      <Navbar />
      <section className="relative isolate min-h-[680px] overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_75%_35%,rgba(225,29,46,.28),transparent_36%),linear-gradient(120deg,#101114_15%,#191b20_70%,#101114)]" />
        <BranchPhoto alt="GymRat Paranaque branch exterior" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-center opacity-35 [mask-image:linear-gradient(to_left,black,transparent_92%)]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/20" />
        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gymyellow/30 bg-gymyellow/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-gymyellow"><span className="h-2 w-2 rounded-full bg-gymyellow" /> A digital member experience concept</div>
            <h1 className="text-5xl font-black uppercase leading-[.98] tracking-tight sm:text-6xl lg:text-7xl">Train hard.<br /><span className="text-gymred">Track</span> your<br />progress.</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">A proposed GymRat Paranaque member portal for easier attendance, membership management, and fitness progress tracking.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/register" className="btn-primary">Create member account <ArrowRight size={17} /></Link><Link href="/login" className="btn-secondary">Member / staff login</Link></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-slate-400"><span className="flex items-center gap-2"><QrCode size={17} className="text-gymyellow" /> QR attendance</span><span className="flex items-center gap-2"><Scale size={17} className="text-gymyellow" /> Weight history</span><span className="flex items-center gap-2"><BarChart3 size={17} className="text-gymyellow" /> Gym analytics</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2rem] bg-gymred/15 blur-3xl" />
            <div className="panel relative overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between"><div><p className="eyebrow">Member portal preview</p><p className="mt-2 text-2xl font-black">Your gym. In your pocket.</p></div><div className="rounded-xl bg-gymred p-3"><QrCode size={24} /></div></div>
              <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-5">
                <div className="flex items-center justify-between text-xs text-slate-400"><span>MEMBER ACCESS</span><span className="rounded-full bg-emerald-400/10 px-3 py-1 font-bold text-emerald-300">ACTIVE</span></div>
                <div className="mt-4 flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-full bg-gymred/20 text-lg font-black text-gymyellow">GR</div><div><p className="font-bold">Member dashboard</p><p className="text-xs text-slate-400">Personal QR and progress records</p></div></div>
                <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Attendance</p><p className="mt-1 text-xl font-black">QR scan</p></div><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Progress</p><p className="mt-1 text-xl font-black">Weight log</p></div></div>
              </div>
              <p className="mt-5 text-xs leading-6 text-slate-500">Demo preview with sample accounts and sample activity.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="max-w-2xl"><p className="eyebrow">Built around the daily gym routine</p><h2 className="mt-4 text-3xl font-black uppercase sm:text-4xl">Less paperwork.<br /><span className="text-gymred">More time to train.</span></h2><p className="mt-5 leading-7 text-slate-400">The proposed system brings member and front-desk tasks into one responsive website.</p></div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map((feature) => { const Icon = feature.icon; return <article key={feature.title} className="panel group p-6 transition hover:-translate-y-1 hover:border-gymred/40"><div className="grid h-12 w-12 place-items-center rounded-xl bg-gymred/15 text-gymyellow transition group-hover:bg-gymred"><Icon size={23} /></div><h3 className="mt-6 text-lg font-extrabold">{feature.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{feature.text}</p></article>; })}</div>
      </section>

      <section id="how-it-works" className="border-y border-white/10 bg-[#15171b]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
          <div><p className="eyebrow">Simple attendance flow</p><h2 className="mt-4 text-3xl font-black uppercase sm:text-4xl">One member QR.<br />Two scans per visit.</h2><p className="mt-5 max-w-xl leading-7 text-slate-400">The member opens their account and displays their personal QR. A staff member scans it at the front desk. The first accepted scan records time-in; the next accepted scan records time-out.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">{[{ n: "01", title: "Member shows QR", text: "The QR is linked to the member account and does not display their personal information." }, { n: "02", title: "Staff scans it", text: "The first accepted scan records TIME IN; the next accepted scan records TIME OUT." }, { n: "03", title: "30-second lock", text: "A repeat scan of the same member QR is blocked during the cooldown." }, { n: "04", title: "Attendance is listed", text: "Staff can review attendance activity and identify busy hours." }].map((item) => <div key={item.n} className="rounded-2xl border border-white/10 bg-black/30 p-6"><span className={`text-4xl font-black ${item.n === "01" || item.n === "04" ? "text-gymred" : "text-gymyellow"}`}>{item.n}</span><h3 className="mt-4 font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p></div>)}</div>
        </div>
      </section>

      <section id="location" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8">
        <div><p className="eyebrow">GymRat Paranaque</p><h2 className="mt-4 text-3xl font-black uppercase sm:text-4xl">Your local gym.<br /><span className="text-gymred">A smarter member system.</span></h2><p className="mt-5 leading-7 text-slate-400">The branch identity and photo references are based on publicly visible GymRat Paranaque pages. The official high-resolution logo and approved interior photos can be swapped in after management approval.</p><div className="mt-8 space-y-3 text-sm text-slate-300"><p><span className="font-bold text-white">Address:</span> #266 Sta. Lucia Street, Paranaque, Metro Manila</p><p><span className="font-bold text-white">Facebook:</span> GymRat Paranaque Branch</p></div><div className="mt-7 flex flex-wrap gap-3"><a className="btn-secondary" href="https://www.facebook.com/GymratParanaqueBranch/" target="_blank" rel="noreferrer">Facebook</a><a className="btn-secondary" href="https://www.instagram.com/gymratpque_official/" target="_blank" rel="noreferrer">Instagram</a></div></div>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel"><BranchPhoto alt="GymRat Paranaque branch exterior photo" className="h-[360px] w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 p-7"><p className="text-xs font-bold uppercase tracking-[.2em] text-gymyellow">Branch photo reference</p><p className="mt-2 text-xl font-black">GymRat Paranaque</p></div></div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8"><div className="rounded-2xl border border-gymyellow/20 bg-gymyellow/5 p-5"><div className="flex items-start gap-3"><Smartphone className="mt-1 shrink-0 text-gymyellow" /><div><p className="font-bold text-white">Presentation demo mode</p><p className="mt-1 text-sm leading-6 text-slate-300">This version stores demo accounts and activity in the current browser only. It is designed to demonstrate the workflow, not to store real member records.</p></div></div></div></section>
      <footer className="border-t border-white/10 bg-black/40"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8"><span>GymRat Paranaque Member Portal - presentation prototype</span><span className="flex items-center gap-2"><Clock3 size={14} /> Demo data only</span></div></footer>
    </main>
  );
}
