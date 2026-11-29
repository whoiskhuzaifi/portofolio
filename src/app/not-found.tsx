import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-base-100 px-6 text-center text-base-content">
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-96 w-96 rounded-full bg-primary/18 blur-[140px]"
      />
      <div className="glass-panel-red relative z-10 max-w-lg rounded-3xl px-8 py-12 sm:px-12">
        <span className="badge badge-soft badge-primary font-mono-tech text-[11px] tracking-[0.3em] uppercase">
          ERROR // 404
        </span>
        <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tighter sm:text-7xl">
          SIGNAL <span className="ghost-red">LOST</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-base-content/70 sm:text-base">
          Halaman yang kamu cari tidak ditemukan. Kembali ke beranda untuk menjelajahi portfolio Utsman Khuzaifi Abdillah.
        </p>
        <Link
          href="/"
          className="btn btn-primary mt-8 rounded-full px-8 font-mono-tech text-xs tracking-[0.22em] uppercase shadow-[0_0_28px_rgba(255,0,60,0.45)]"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
