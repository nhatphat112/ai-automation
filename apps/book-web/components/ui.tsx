import Link from "next/link";
import { ReactNode } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(194,65,12,0.12),_transparent_30%),linear-gradient(180deg,_#fffdf7,_#f8f4ea)]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 lg:px-8">{children}</main>
    </div>
  );
}

export function Navbar() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/books", label: "Books" },
    { href: "/cart", label: "Cart" },
    { href: "/orders", label: "Orders" },
    { href: "/admin", label: "Admin" }
  ];

  return (
    <header className="border-b border-oak/10 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-oak/50">Book AI</p>
          <h1 className="text-2xl font-semibold">Reading Room</h1>
        </div>
        <nav className="flex gap-5 text-sm text-oak/70">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-oak">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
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
    <section className="rounded-3xl border border-oak/10 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        {description ? <p className="text-sm text-oak/60">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function Button({ children, href }: { children: ReactNode; href?: string }) {
  const className =
    "inline-flex items-center rounded-full bg-ember px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-700";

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
  type = "text"
}: {
  placeholder: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      className="w-full rounded-2xl border border-oak/15 bg-parchment px-4 py-3 text-sm outline-none"
      placeholder={placeholder}
    />
  );
}

export function BookCard({
  title,
  author,
  price,
  description
}: {
  title: string;
  author: string;
  price: number;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-oak/10 bg-white p-6">
      <p className="text-sm uppercase tracking-[0.25em] text-oak/40">{author}</p>
      <h3 className="mt-2 text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm text-oak/65">{description}</p>
      <p className="mt-4 text-lg font-semibold">${price}</p>
    </div>
  );
}

export function CartItem({
  title,
  quantity,
  price
}: {
  title: string;
  quantity: number;
  price: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-oak/10 px-4 py-4">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-oak/60">Quantity: {quantity}</p>
      </div>
      <p className="font-semibold">${price}</p>
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return <div className="rounded-3xl border border-dashed border-oak/20 p-6 text-oak/60">{message}</div>;
}

export function LoadingState({ message }: { message: string }) {
  return <div className="rounded-3xl border border-oak/10 p-6 text-oak/70">{message}</div>;
}

export function ErrorState({ message }: { message: string }) {
  return <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">{message}</div>;
}
