"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const sendTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (sendTimerRef.current) window.clearTimeout(sendTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(
        () => setCopiedEmail(false),
        2200
      );
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = "Nama lengkap minimal 2 karakter.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Masukkan alamat email yang valid.";
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = "Tulis pesan minimal 8 karakter.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    sendTimerRef.current = window.setTimeout(() => {
      setStatus("sent");
    }, 650);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setMessage("");
    setErrors({});
    setStatus("idle");
  };

  const encodedSubject = encodeURIComponent(
    `Pesan Portofolio dari ${fullName.trim() || "Pengunjung"}`
  );
  const encodedBody = encodeURIComponent(
    `Halo Utsman Khuzaifi,\n\nNama: ${fullName.trim()}\nEmail: ${email.trim()}\n\nPesan:\n${message.trim()}`
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-28"
    >
      {/* Ambient Indigo/Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-600/14 via-blue-600/14 to-cyan-500/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 lg:px-12">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-12 max-w-xl text-center"
        >
          <h2
            id="contact-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Contact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Punya pertanyaan, ide kolaborasi, atau sekadar ingin berdiskusi
            tentang teknologi? Kirim pesan langsung melalui form di bawah.
          </p>
        </motion.div>

        {/* 2-Column Dark Glass Layout: Contact Details + Contact Form */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Direct Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-xl sm:p-7 lg:col-span-5"
          >
            <div>
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-medium text-emerald-300">
                  Open for Discussion &amp; Learning
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-white">
                Let&apos;s Connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Terbuka untuk berbagi ilmu, diskusi pengembangan web, dan
                menjalin koneksi baru.
              </p>

              {/* Contact Info List */}
              <div className="mt-7 space-y-4">
                <div className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/70 p-3.5">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-sky-400">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-zinc-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="block truncate text-sm font-medium text-zinc-100 transition-colors hover:text-sky-300"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                    title={copiedEmail ? "Tersalin!" : "Salin email"}
                  >
                    {copiedEmail ? (
                      <Check
                        className="h-4 w-4 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/70 p-3.5 transition-colors hover:border-blue-500/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/15 text-cyan-300">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-zinc-400">
                      WhatsApp
                    </p>
                    <p className="text-sm font-medium text-zinc-100">
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/70 p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-zinc-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-zinc-100">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/70 p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-300">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-zinc-400">
                      Campus
                    </p>
                    <p className="text-sm font-medium text-zinc-100">
                      {SITE_CONFIG.university} · PPKn
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Dark Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-[#080c18]/85 p-6 shadow-[0_0_55px_-18px_rgba(37,99,235,0.35)] backdrop-blur-xl sm:p-8 lg:col-span-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/55 to-transparent"
            />

            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  aria-live="polite"
                  className="flex h-full min-h-[340px] flex-col items-center justify-center py-6 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-blue-500/20 text-cyan-300 shadow-[0_0_32px_rgba(56,189,248,0.35)]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Message Ready!
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                    Terima kasih,{" "}
                    <span className="font-semibold text-white">{fullName}</span>
                    . Pesanmu telah disiapkan — lanjutkan kirim langsung lewat
                    Email atau WhatsApp agar segera terbaca.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`}
                      className="rb-btn-accent inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim via Email</span>
                    </a>
                    <a
                      href={`${SITE_CONFIG.whatsappUrl}?text=${encodedBody}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rb-btn-dark inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-cyan-300"
                        aria-hidden="true"
                      />
                      <span>Kirim via WhatsApp</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 cursor-pointer text-xs font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
                  >
                    Tulis pesan lainnya
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold tracking-wide text-zinc-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="Masukkan nama lengkap..."
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-blue-500 focus:outline-none sm:text-sm"
                    />
                    {errors.fullName ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold tracking-wide text-zinc-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="nama@email.com"
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-blue-500 focus:outline-none sm:text-sm"
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold tracking-wide text-zinc-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Tulis pesan, ide, atau pertanyaanmu..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-blue-500 focus:outline-none sm:text-sm"
                    />
                    {errors.message ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileTap={{ scale: 0.985 }}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_38px_rgba(56,189,248,0.55)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
