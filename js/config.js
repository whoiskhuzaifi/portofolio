// ============================================================================
// KONFIGURASI UTAMA PORTOFOLIO & LIVE CHAT FIREBASE
// Ubah URL Firebase atau ganti path gambar/audio cukup dari file ini saja.
// ============================================================================

window.LIVE_CHAT_CONFIG = {
  firebaseDatabaseUrl: "https://portofolio-utsman-default-rtdb.asia-southeast1.firebasedatabase.app",
  collectionPath: "jejak_live_chat",
  pollIntervalMs: 4500,
};

window.ASSETS = {
  // Gambar utama & logo
  newspaper: "assets/images/newspaper-bg.webp",
  portrait: "assets/images/utsman-hero.webp",
  lanyardPortrait: "assets/images/khuzaifi-lanyard.webp",
  unpamLogo: "assets/images/unpam-logo.webp",
  ppknLogo: "assets/images/ppkn-logo.webp",

  // Cover thumbnail Reels Instagram (bisa diganti ke foto masing-masing)
  reelCover1: "assets/images/reels/reel-cover-1.webp",
  reelCover2: "assets/images/reels/reel-cover-2.webp",
  reelCover3: "assets/images/reels/reel-cover-3.webp",
  reelCover4: "assets/images/reels/reel-cover-4.webp",
  reelCover5: "assets/images/reels/reel-cover-5.webp",
  reelCover6: "assets/images/reels/reel-cover-6.webp",

  // Audio efek pukul Badut Tinta 3D
  prikitiwAudio: "assets/audio/prikitiw.mp3",

  // File CV (PDF)
  cv: "CV-Utsman-Khuzaifi-Abdillah.pdf",
};
