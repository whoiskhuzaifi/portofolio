"use client";

export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02040a]"
    >
      {/* Primary Deep Indigo & Electric Blue Northern Curtain */}
      <div
        className="aurora-blob-a absolute -left-[18%] -top-[22%] h-[72vh] w-[72vw] max-w-[980px] rounded-full opacity-55 blur-[135px]"
        style={{
          background:
            "radial-gradient(circle at 38% 42%, rgba(37, 99, 235, 0.34) 0%, rgba(30, 58, 138, 0.26) 44%, transparent 74%)",
        }}
      />

      {/* Secondary Cyan Glow Atmospheric Ribbon */}
      <div
        className="aurora-blob-b absolute -right-[16%] top-[14%] h-[68vh] w-[68vw] max-w-[920px] rounded-full opacity-50 blur-[145px]"
        style={{
          background:
            "radial-gradient(circle at 60% 45%, rgba(6, 182, 212, 0.28) 0%, rgba(56, 189, 248, 0.16) 38%, rgba(30, 58, 138, 0.14) 64%, transparent 78%)",
        }}
      />

      {/* Deep Abyss Horizon Pool */}
      <div
        className="aurora-blob-c absolute -bottom-[24%] left-[22%] h-[62vh] w-[64vw] max-w-[900px] rounded-full opacity-45 blur-[150px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(30, 58, 138, 0.42) 0%, rgba(37, 99, 235, 0.2) 46%, transparent 75%)",
        }}
      />

      {/* Subtle Conic Aurora Shimmer Veil */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          background:
            "radial-gradient(120% 70% at 50% 0%, rgba(56, 189, 248, 0.16) 0%, rgba(37, 99, 235, 0.08) 38%, transparent 72%)",
        }}
      />
    </div>
  );
}
