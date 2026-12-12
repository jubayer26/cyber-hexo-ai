import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "CYBER HEXO AI | Command Center", description: "Social media command center and AI video production studio." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
