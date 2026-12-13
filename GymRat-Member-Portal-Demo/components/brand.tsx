"use client";

import { useState } from "react";
import Link from "next/link";
import { Dumbbell } from "lucide-react";

const logoSources = [
  "https://graph.facebook.com/728026627591597/picture?type=large",
  "https://img4.localgymsandfitness.com/917/622/1162887989176227.jpg",
  "/gymrat-mark.svg",
];

export function Brand({ compact = false }: { compact?: boolean }) {
  const [logoIndex, setLogoIndex] = useState(0);
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="GymRat Paranaque home">
      <span className="relative grid h-12 w-[92px] shrink-0 place-items-center overflow-hidden rounded-xl border border-gymyellow/50 bg-black shadow-glow">
        <Dumbbell size={25} strokeWidth={2.5} className="absolute text-gymyellow" />
        <img
          key={logoSources[logoIndex]}
          src={logoSources[logoIndex]}
          alt="GymRat Paranaque logo"
          referrerPolicy="no-referrer"
          className="relative z-10 h-full w-full object-contain p-1"
          onError={() => setLogoIndex((current) => Math.min(current + 1, logoSources.length - 1))}
        />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block text-xs font-black uppercase tracking-[.2em] text-white">Member Portal</span>
          <span className="mt-1 block text-[9px] font-bold tracking-[.25em] text-gymyellow">PARANAQUE</span>
        </span>
      )}
    </Link>
  );
}
