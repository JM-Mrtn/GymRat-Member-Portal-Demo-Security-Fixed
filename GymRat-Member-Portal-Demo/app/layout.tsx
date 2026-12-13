import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GymRat Paranaque | Member Portal Demo",
  description: "Presentation prototype for a GymRat Paranaque member and gym operations portal.",
  icons: { icon: "/gymrat-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
