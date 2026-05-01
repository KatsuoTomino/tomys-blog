import Link from "next/link";

const nav = [
  { href: "/", label: "ホーム" },
  { href: "/blog", label: "ブログ" },
  { href: "/about", label: "About" },
] as const;

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-bg) 85%, transparent)",
        borderColor: "var(--color-border-warm)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* ロゴ: Playfair Display（font-serif） */}
        <Link
          href="/"
          className="font-serif text-xl tracking-wide transition-opacity hover:opacity-60"
          style={{ color: "var(--color-text-primary)" }}
        >
          my notes
        </Link>

        {/* ナビゲーション */}
        <nav aria-label="主なナビゲーション">
          <ul className="flex items-center gap-1 sm:gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-150 hover:bg-bg-muted sm:text-sm"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
