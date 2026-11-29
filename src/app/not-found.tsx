import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-base-100 px-6 text-center text-base-content">
      <div
        aria-hidden="true"
        className="aurora-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="aurora-blob-a pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#2563eb]/22 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="aurora-blob-b pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-[#06b6d4]/20 blur-[140px]"
      />
      <div className="liquid-glass-elevated relative z-10 max-w-lg rounded-3xl px-8 py-12 sm:px-12">
        <span className="badge badge-soft badge-info rounded-full border border-accent/35 font-mono-tech text-[11px] tracking-[0.3em] uppercase">
          ERROR // 404
        </span>
        <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tighter text-base-content sm:text-7xl">
          SIGNAL <span className="ghost-aurora">LOST</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#94a3b8] sm:text-base">
          Halaman yang kamu cari tidak ditemukan. Kembali ke beranda untuk
          menjelajahi portfolio Utsman Khuzaifi Abdillah.
        </p>
        <Link
          href="/"
          className="btn liquid-glass-btn-primary mt-8 h-auto min-h-11 rounded-full px-8 py-3.5 font-mono-tech text-xs font-bold tracking-[0.22em] uppercase"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
