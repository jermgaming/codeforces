import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 h-14 bg-lc-bg-secondary border-b border-lc-border flex items-center px-6">
      <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
            fill="#ffa116"
            stroke="#ffa116"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-xl font-semibold tracking-tight">CodeFroces</span>
      </Link>
      <div className="ml-10 flex gap-6">
        <Link
          href="/"
          className="text-sm text-lc-text hover:text-white transition-colors"
        >
          Problems
        </Link>
      </div>
    </nav>
  );
}
