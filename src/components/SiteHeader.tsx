import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="GTS Travel"
            width={56}
            height={56}
            className="h-12 w-12 rounded-full object-cover shadow-md ring-2 ring-white/80 sm:h-14 sm:w-14"
            priority
          />
          <div className="leading-tight text-white drop-shadow">
            <p className="text-sm font-extrabold tracking-wide sm:text-base">
              GTS Travel
            </p>
            <p className="text-xs text-white/90 sm:text-sm">للسياحة والأسفار</p>
          </div>
        </Link>
        <nav className="flex items-center gap-3 text-sm font-medium text-white/95">
          <a
            href="#feedback"
            className="rounded-full bg-white/15 px-4 py-2 backdrop-blur transition hover:bg-white/25"
          >
            التقييم
          </a>
          <Link
            href="/admin"
            className="rounded-full border border-white/35 px-4 py-2 transition hover:bg-white/10"
          >
            الإدارة
          </Link>
        </nav>
      </div>
    </header>
  );
}
