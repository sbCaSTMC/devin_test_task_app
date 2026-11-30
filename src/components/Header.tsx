"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "ダッシュボード" },
  { href: "/entries", label: "記録一覧" },
  { href: "/settings", label: "設定" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex flex-col items-start px-4 pt-3 sm:h-14 sm:flex-row sm:items-center sm:pt-0">
        <Link href="/dashboard" className="flex items-center space-x-2 sm:mr-6">
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Personal Dashboard
          </span>
        </Link>
        <nav className="flex items-center gap-5 whitespace-nowrap text-sm font-medium sm:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors hover:text-foreground/80 max-sm:flex max-sm:min-h-11 max-sm:min-w-11 max-sm:items-center ${
                pathname === item.href
                  ? "text-foreground font-semibold"
                  : "text-foreground/60"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
