import Link from "next/link";
import type { ReactNode } from "react";

export default function HidayaLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="fr" className="min-h-screen bg-[#fcfaf5] px-5 pb-16 pt-28 text-[#352a1f]">
      <main className="mx-auto max-w-3xl">
        {children}
        <nav aria-label="Pages Hidaya" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#e9dfc9] pt-5 text-sm font-medium text-[#1e603d]">
          <Link href="/projects/hidaya">Hidaya</Link>
          <Link href="/projects/hidaya/support">Assistance</Link>
          <Link href="/projects/hidaya/privacy-policy">Confidentialité</Link>
          <Link href="/projects/hidaya/terms">Conditions d’utilisation</Link>
        </nav>
      </main>
    </div>
  );
}
