import { siteConfig } from "@/data/portfolio";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative z-10 w-full bg-[var(--accent)] text-[var(--fg-inverted)]">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between px-6 py-10 md:px-10">
        {/* Top Row: 3 Columns */}
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-sm opacity-75">Email :</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="type-body-semibold mt-1 inline-block hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>

          <div>
            <p className="text-sm opacity-75">Call Today :</p>
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="type-body-semibold mt-1 inline-block hover:underline"
            >
              {siteConfig.phone}
            </a>
          </div>

          <div>
            <p className="text-sm opacity-75">Social :</p>
            <div className="mt-2">
              <SocialIcons inverted />
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-7 h-px w-full bg-current opacity-20" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-3 text-sm sm:flex-row sm:items-center">
          <p className="opacity-85">{siteConfig.copyright}</p>
          <div className="flex items-center gap-2">
            <span className="opacity-75">Created by</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--fg-inverted)] text-[10px] font-bold text-[var(--accent)]">
              OS
            </span>
            <span className="font-semibold">{siteConfig.creditName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
