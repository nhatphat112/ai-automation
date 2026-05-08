import Link from "next/link";
import { ReactNode } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <Sidebar />
        <main className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
          <Topbar />
          {children}
        </main>
      </div>
    </div>
  );
}

export function Sidebar() {
  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/errors", label: "Errors" },
    { href: "/bug-tasks", label: "Bug Tasks" },
    { href: "/agent-runs", label: "Agent Runs" },
    { href: "/server-metrics", label: "Server Metrics" },
    { href: "/settings/notifications", label: "Notifications" }
  ];

  return (
    <aside className="hidden w-64 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 lg:block">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">AI Monitoring</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Control Room</h1>
      </div>
      <nav className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-2xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export function Topbar() {
  return (
    <div className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
      <div>
        <p className="text-sm text-slate-400">Local visibility for Book AI System</p>
        <h2 className="text-xl font-semibold text-white">Monitoring workspace</h2>
      </div>
      <Button href="/errors">Review Errors</Button>
    </div>
  );
}

export function Card({
  title,
  description,
  children
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {description ? <p className="text-sm text-slate-400">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function Button({
  children,
  href
}: {
  children: ReactNode;
  href?: string;
}) {
  const className =
    "inline-flex items-center rounded-full bg-signal px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-orange-400";

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return <button className={className}>{children}</button>;
}

export function Input({
  placeholder,
  defaultValue
}: {
  placeholder: string;
  defaultValue?: string;
}) {
  return (
    <input
      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500"
      placeholder={placeholder}
      defaultValue={defaultValue}
    />
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
      {children}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: string }) {
  const className =
    severity === "critical"
      ? "bg-red-500/20 text-red-200"
      : severity === "high"
        ? "bg-orange-500/20 text-orange-200"
        : "bg-slate-700 text-slate-200";

  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${className}`}>{severity}</span>;
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200">
      {status}
    </span>
  );
}

export function DataTable({
  headers,
  rows
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="text-slate-400">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-3 py-2 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-slate-800 text-slate-200">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return <div className="rounded-3xl border border-dashed border-slate-700 p-6 text-slate-400">{message}</div>;
}

export function LoadingState({ message }: { message: string }) {
  return <div className="rounded-3xl border border-slate-800 p-6 text-slate-300">{message}</div>;
}

export function ErrorState({ message }: { message: string }) {
  return <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-red-100">{message}</div>;
}
