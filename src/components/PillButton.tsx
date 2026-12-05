import Link from "next/link";

export function PillButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`font-antonio inline-flex items-center justify-center rounded-[99px] border border-[var(--accent)] bg-transparent px-8 py-3 text-[22px] font-normal uppercase leading-[1.2] tracking-normal text-[var(--accent)] transition-colors duration-250 hover:bg-[var(--accent)] hover:text-[var(--fg-inverted)] sm:text-[26px] ${className}`}
    >
      {children}
    </Link>
  );
}
