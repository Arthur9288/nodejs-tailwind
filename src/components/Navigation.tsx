import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-baseline mix-blend-difference invert dark:invert-0">
      <Link href="/" className="text-xl font-bold tracking-tighter uppercase group">
        Shinji <span className="text-accent-pink group-hover:text-accent-cyan transition-colors">Kenji</span>
      </Link>
      <div className="flex gap-12 text-xs font-medium uppercase tracking-[0.2em]">
        <Link href="/" className="hover:text-accent-pink transition-colors">Intro</Link>
        <Link href="/contact" className="hover:text-accent-cyan transition-colors">Contact</Link>
      </div>
    </nav>
  );
}
