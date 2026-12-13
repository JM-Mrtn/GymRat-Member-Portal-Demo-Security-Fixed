"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { getDemoSession } from "@/lib/demo-store";

export default function AdminPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const session = getDemoSession();
    if (!session) router.replace("/login");
    else if (session.role !== "admin") router.replace("/member");
    else setReady(true);
  }, [router]);
  if (!ready) return <div className="page-shell grid min-h-screen place-items-center text-sm text-slate-400">Loading staff portal...</div>;
  return <AdminDashboard />;
}
