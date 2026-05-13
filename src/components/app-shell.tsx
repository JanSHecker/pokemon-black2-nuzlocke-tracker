import Link from "next/link";
import type { ReactNode } from "react";

export function AppShell({
  activeRoute,
  children,
}: {
  activeRoute: "sessions" | "stats";
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="border-b border-[var(--color-border)] bg-[var(--color-panel)] lg:border-r lg:border-b-0">
          <div className="flex h-full flex-col gap-8 px-6 py-8">
            <div className="space-y-2">
              <div>
                <h1 className="text-2xl font-semibold">Pokémon Black 2 Nuzlocke Tracker</h1>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                  Spieler, Sessions, Encounter-Slots und Gesamtstatistiken in
                  einer ruhigen Oberfläche ohne Dashboard-Füllmaterial.
                </p>
              </div>
            </div>

            <nav className="space-y-2 text-sm">
              <NavItem href="/" active={activeRoute === "sessions"}>
                Session Management
              </NavItem>
              <NavItem href="/stats" active={activeRoute === "stats"}>
                Stats
              </NavItem>
            </nav>
          </div>
        </aside>

        <main className="px-5 py-6 sm:px-8 lg:px-10 lg:py-8">{children}</main>
      </div>
    </div>
  );
}

function NavItem({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`block rounded-[8px] border px-3 py-2 transition-colors ${
        active
          ? "border-[var(--color-text)] bg-[var(--color-bg)] text-[var(--color-text)]"
          : "border-transparent text-[var(--color-muted)] hover:border-[var(--color-border)] hover:bg-[var(--color-bg)] hover:text-[var(--color-text)]"
      }`}
    >
      {children}
    </Link>
  );
}
