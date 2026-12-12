import Link from "next/link";
import { LogoFull } from "@/components/Logo";

// 404 (en anglais, langue par défaut ; liens vers les deux langues)
export default function NotFound() {
  return (
    <main className="top dk flex min-h-screen flex-col items-center justify-center gap-6 text-center">
      <span className="halo halo-a" aria-hidden="true" />
      <span className="halo halo-b" aria-hidden="true" />
      <LogoFull size={28} />
      <h1 className="t-h1 mix relative">
        This page <em>wandered off</em>.
      </h1>
      <p className="relative text-mutedDark">The link may be broken, or the page has moved. · Cette page s’est égarée.</p>
      <div className="relative flex gap-2.5">
        <Link href="/" className="btn btn-blush">
          Back home
        </Link>
        <Link href="/fr" className="btn btn-glass glass-dark">
          Accueil (FR)
        </Link>
      </div>
    </main>
  );
}
