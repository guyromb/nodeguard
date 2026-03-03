import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NodeGuard', description: 'SaaS platform that automatically scans Node.js microservice repositories to detect distributed systems anti-patterns (ha' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
