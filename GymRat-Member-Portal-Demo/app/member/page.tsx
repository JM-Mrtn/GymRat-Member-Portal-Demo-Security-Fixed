"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MemberDashboard } from "@/components/member-dashboard";
import { getDemoSession, getDemoStore } from "@/lib/demo-store";

export default function MemberPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const session = getDemoSession();
    if (!session) router.replace("/login");
    else if (session.role === "admin") router.replace("/admin");
    else if (!getDemoStore().members.some((member) => member.id === session.memberId)) router.replace("/login");
    else setReady(true);
  }, [router]);
  if (!ready) return <div className="page-shell grid min-h-screen place-items-center text-sm text-slate-400">Loading member portal...</div>;
  return <MemberDashboard />;
}
