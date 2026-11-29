import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-6 text-center text-[#F5F5F5]">
      <p className="font-mono-tech text-xs tracking-[0.36em] text-[#FF3333] uppercase">
        ERROR // 404
      </p>
      <h1 className="mt-4 font-display text-5xl sm:text-7xl font-extrabold tracking-tighter">
        SIGNAL <span className="ghost-red">LOST</span>
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-[#888888]">
        Halaman yang kamu cari tidak ditemukan. Kembali ke beranda untuk menjelajahi portfolio Utsman Khuzaifi Abdillah.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full bg-[#FF2020] px-7 py-3.5 font-mono-tech text-xs font-bold tracking-[0.22em] text-[#050505] uppercase shadow-[0_0_28px_rgba(255,32,32,0.45)] transition-colors hover:bg-[#FF3333]"
      >
        Back to Portfolio
      </Link>
    </main>
  );
}
