import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#09090b] px-6 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/25 via-blue-600/30 to-cyan-500/25 blur-[130px]"
      />
      <div className="relative z-10 max-w-md rounded-3xl border border-blue-500/30 bg-[#090d1a]/85 px-8 py-12 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-10">
        <span className="inline-flex rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-300 uppercase">
          Error 404
        </span>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Halaman yang kamu cari tidak ditemukan. Kembali ke beranda untuk
          melihat portofolio Utsman Khuzaifi Abdillah.
        </p>
        <Link
          href="/"
          className="rb-btn-accent mt-8 inline-flex min-h-11 items-center justify-center rounded-full px-7 py-3 text-sm font-semibold"
        >
          Back to Portofolio
        </Link>
      </div>
    </main>
  );
}
