"use client";

import { useState } from "react";

const photoSources = [
  "https://img4.localgymsandfitness.com/256/062/1195710652560627.jpg",
  "https://img4.localgymsandfitness.com/917/622/1162887989176227.jpg",
];

export function BranchPhoto({ className = "", alt = "GymRat Paranaque branch" }: { className?: string; alt?: string }) {
  const [index, setIndex] = useState(0);
  return (
    <img
      key={photoSources[index]}
      src={photoSources[index]}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setIndex((current) => Math.min(current + 1, photoSources.length - 1))}
    />
  );
}
