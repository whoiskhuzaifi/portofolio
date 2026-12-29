// ============================================================================
// LIVE CHAT ("TULIS JEJAKMU" & "JEJAK PENGUNJUNG")
// Sinkronisasi Firebase Realtime Database + Cross-Tab + LocalStorage Fallback
// ============================================================================

(() => {
      // 9. Contact Form & Copy Email
      function initContact() {
        const copyBtn = document.getElementById("copy-email-btn");
        const copyDefault = document.getElementById("copy-icon-default");
        const copyDone = document.getElementById("copy-icon-done");
        let copyTimer = 0;

        if (copyBtn) {
          copyBtn.addEventListener("click", async () => {
            const email = "khuzaifiiiiganz@gmail.com";
            let copied = false;
            try {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
                copied = true;
              }
            } catch (_) {}
            if (!copied) {
              const ta = document.createElement("textarea");
              ta.value = email;
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              try { document.execCommand("copy"); copied = true; } catch (_) {}
              document.body.removeChild(ta);
            }
            if (copied) {
              copyDefault.classList.add("hidden");
              copyDone.classList.remove("hidden");
              clearTimeout(copyTimer);
              copyTimer = setTimeout(() => {
                copyDefault.classList.remove("hidden");
                copyDone.classList.add("hidden");
              }, 2200);
            }
          });
        }

        // Live Chat ("Jejak Pengunjung") — Open Replies + Real-Time Sync
        // Untuk sinkronisasi global antar semua pengunjung saat deploy di Vercel/GitHub:
        // isi firebaseDatabaseUrl dengan URL Firebase Realtime Database gratis kamu,
        // contoh: "https://portofolio-chat-default-rtdb.asia-southeast1.firebasedatabase.app"
        const LIVE_CHAT_CONFIG = window.LIVE_CHAT_CONFIG || { firebaseDatabaseUrl: "", collectionPath: "jejak_live_chat", pollIntervalMs: 4500 };

        const STORAGE_KEY = "whoiskhuzaifi_live_chat_v2";
        const PROFILE_KEY = "whoiskhuzaifi_chat_visitor_name";
        const CHANNEL_NAME = "whoiskhuzaifi_live_chat_channel_v2";

        const DEFAULT_ENTRIES = [
          {
            id: "gb-seed-1",
            name: "Raka",
            email: "raka.pratama@gmail.com",
            message: "Keren man webnya, badut yang bisa diputer itu lucu banget wkwk.",
            createdAt: "28 Des 2026 · 10:15",
            ts: 1798427700000,
            replies: [
              {
                id: "rep-seed-1",
                author: "Utsman Khuzaifi",
                text: "Makasih banyak Raka! Iseng bikin biar nggak terlalu kaku aja.",
                createdAt: "28 Des 2026 · 10:42",
                ts: 1798429320000,
              },
            ],
          },
          {
            id: "gb-seed-2",
            name: "Nadia",
            email: "nadia.aulia@gmail.com",
            message: "Semangat terus kuliahnya ya Man, makin jago aja bikin webnya.",
            createdAt: "27 Des 2026 · 19:30",
            ts: 1798374600000,
            replies: [],
          },
        ];

        const escapeHtml = (str) =>
          String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

        const getInitials = (name) => {
          const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
          if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
          return (parts[0] || "?").slice(0, 2).toUpperCase();
        };

        const formatNow = () => {
          try {
            const d = new Date();
            const date = d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
            const time = d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false });
            return `${date} · ${time}`;
          } catch (_) {
            return "Baru saja";
          }
        };

        const getSavedVisitorName = () => {
          try { return localStorage.getItem(PROFILE_KEY) || ""; } catch (_) { return ""; }
        };
        const setSavedVisitorName = (name) => {
          if (!name) return;
          try { localStorage.setItem(PROFILE_KEY, name.trim()); } catch (_) {}
        };

        const normalizeEntries = (list) => {
          if (!Array.isArray(list)) return [];
          return list
            .filter((item) => item && item.id && item.name && item.message)
            .map((item) => ({
              id: String(item.id),
              name: String(item.name),
              email: item.email ? String(item.email) : "",
              message: String(item.message),
              createdAt: String(item.createdAt || "Baru saja"),
              ts: Number(item.ts) || 0,
              replies: Array.isArray(item.replies)
                ? item.replies
                    .filter((r) => r && r.text)
                    .map((r) => ({
                      id: String(r.id || "rep-" + Math.random().toString(36).slice(2, 8)),
                      author: String(r.author || "Pengunjung"),
                      text: String(r.text),
                      createdAt: String(r.createdAt || "Baru saja"),
                      ts: Number(r.ts) || 0,
                    }))
                : [],
            }))
            .sort((a, b) => (b.ts || 0) - (a.ts || 0));
        };

        const mergeEntries = (localList, incomingList) => {
          const map = new Map();
          for (const item of [...localList, ...incomingList]) {
            const existing = map.get(item.id);
            if (!existing) {
              map.set(item.id, { ...item, replies: [...(item.replies || [])] });
            } else {
              const repMap = new Map();
              for (const r of [...(existing.replies || []), ...(item.replies || [])]) {
                repMap.set(r.id, r);
              }
              existing.replies = Array.from(repMap.values()).sort((a, b) => (a.ts || 0) - (b.ts || 0));
            }
          }
          return Array.from(map.values()).sort((a, b) => (b.ts || 0) - (a.ts || 0));
        };

        let entries = [];
        try {
          const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("whoiskhuzaifi_guestbook_v1");
          if (raw) {
            const parsed = normalizeEntries(JSON.parse(raw));
            if (parsed.length > 0) entries = parsed;
          }
        } catch (_) {}
        if (!entries.length) entries = DEFAULT_ENTRIES.map((e) => ({ ...e, replies: [...e.replies] }));

        let openReplyId = null;
        let lastAddedId = null;
        let chatChannel = null;
        try {
          if (typeof BroadcastChannel !== "undefined") {
            chatChannel = new BroadcastChannel(CHANNEL_NAME);
          }
        } catch (_) {}

        const listEl = document.getElementById("guestbook-list");
        const countEl = document.getElementById("guestbook-count");
        const statusTextEl = document.getElementById("live-chat-status-text");
        const refreshBtn = document.getElementById("live-chat-refresh-btn");
        const toastEl = document.getElementById("guestbook-toast");
        const toastText = document.getElementById("guestbook-toast-text");
        let toastTimer = 0;

        const hasCloudSync =
          typeof LIVE_CHAT_CONFIG.firebaseDatabaseUrl === "string" &&
          LIVE_CHAT_CONFIG.firebaseDatabaseUrl.trim().startsWith("https://");

        const getCloudEndpoint = (subPath = "") => {
          const base = LIVE_CHAT_CONFIG.firebaseDatabaseUrl.trim().replace(/\/+$/, "");
          const suffix = subPath ? `/${subPath}` : "";
          return `${base}/${LIVE_CHAT_CONFIG.collectionPath}${suffix}.json`;
        };

        const setStatusLabel = (text) => {
          if (statusTextEl) statusTextEl.textContent = text;
        };

        const saveEntries = (broadcast = true) => {
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); } catch (_) {}
          if (broadcast && chatChannel) {
            try { chatChannel.postMessage({ type: "sync", entries }); } catch (_) {}
          }
        };

        const syncFromCloud = async (silent = true) => {
          if (!hasCloudSync) return;
          if (!silent) setStatusLabel("Menyinkronkan...");
          try {
            const res = await fetch(getCloudEndpoint(), { cache: "no-store" });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const data = await res.json();
            if (data && typeof data === "object") {
              const cloudList = normalizeEntries(Object.values(data));
              if (cloudList.length > 0) {
                const prevSig = JSON.stringify(entries);
                entries = mergeEntries(entries, cloudList);
                if (JSON.stringify(entries) !== prevSig) {
                  saveEntries(false);
                  renderGuestbook();
                }
              }
            }
            setStatusLabel("Live Global");
          } catch (_) {
            setStatusLabel("Live Lokal");
          }
        };

        const pushEntryToCloud = async (entry) => {
          if (!hasCloudSync) return;
          try {
            await fetch(getCloudEndpoint(encodeURIComponent(entry.id)), {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(entry),
            });
            setStatusLabel("Live Global");
          } catch (_) {
            setStatusLabel("Live Lokal");
          }
        };

        const showToast = (msg) => {
          if (!toastEl || !toastText) return;
          toastText.textContent = msg;
          toastEl.classList.remove("hidden");
          toastEl.classList.add("flex");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            toastEl.classList.add("hidden");
            toastEl.classList.remove("flex");
          }, 3200);
        };

        const REPLY_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 text-red-400" aria-hidden="true"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>`;

        const renderGuestbook = () => {
          if (!listEl) return;
          const totalReplies = entries.reduce((acc, item) => acc + (item.replies ? item.replies.length : 0), 0);
          if (countEl) {
            countEl.textContent = totalReplies > 0
              ? `${entries.length} Pesan · ${totalReplies} Balasan`
              : `${entries.length} Pesan`;
          }

          if (!entries.length) {
            listEl.innerHTML = `<div class="rounded-xl border border-dashed border-white/15 bg-zinc-950/60 px-6 py-10 text-center text-sm text-zinc-400">
              Belum ada pesan di Live Chat. Jadilah yang pertama meninggalkan jejak di atas!
            </div>`;
            return;
          }

          const savedName = getSavedVisitorName();

          listEl.innerHTML = entries
            .map((item) => {
              const replies = item.replies || [];
              const repliesHtml = replies
                .map(
                  (rep) => `
                  <div class="mt-3 ml-3 rounded-xl border border-white/10 border-l-2 border-l-red-600/80 bg-zinc-900/60 px-4 py-3 sm:ml-6 ${rep.id === lastAddedId ? "chat-pop-in" : ""}">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-zinc-800 font-mono text-[10px] font-bold text-stone-200">${escapeHtml(getInitials(rep.author))}</span>
                        <span class="text-xs font-bold text-stone-100">${escapeHtml(rep.author || "Pengunjung")}</span>
                      </div>
                      <span class="font-mono text-[10px] text-zinc-500">${escapeHtml(rep.createdAt || "")}</span>
                    </div>
                    <p class="mt-1.5 text-xs leading-relaxed text-zinc-200 sm:text-sm">${escapeHtml(rep.text)}</p>
                  </div>`
                )
                .join("");

              const replyFormHtml =
                openReplyId === item.id
                  ? `
                  <form data-reply-form="${escapeHtml(item.id)}" class="mt-3 ml-3 rounded-xl border border-white/12 bg-zinc-950/90 p-3.5 sm:ml-6">
                    <label class="mb-2 block text-[11px] font-semibold text-stone-300">Balas pesan <span class="text-red-400">${escapeHtml(item.name)}</span></label>
                    <input type="text" required maxlength="50" value="${escapeHtml(savedName)}" placeholder="Nama kamu..." class="reply-author mb-2 w-full rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-red-700 focus:outline-none sm:text-sm" />
                    <textarea rows="2" required maxlength="400" placeholder="Tulis balasanmu di sini..." class="reply-input w-full resize-none rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-red-700 focus:outline-none sm:text-sm"></textarea>
                    <div class="mt-2.5 flex items-center justify-end gap-2">
                      <button type="button" data-reply-cancel="${escapeHtml(item.id)}" class="cursor-pointer rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-white/25 hover:text-white">Batal</button>
                      <button type="submit" class="cursor-pointer rounded-lg bg-red-800 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700">Kirim Balasan</button>
                    </div>
                  </form>`
                  : "";

              return `
              <article class="rounded-xl border border-white/10 bg-zinc-950/75 p-4 transition-colors hover:border-stone-300/25 sm:p-5 ${item.id === lastAddedId ? "chat-pop-in" : ""}">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex min-w-0 items-center gap-3">
                    <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-red-800/45 bg-gradient-to-br from-zinc-900 to-red-950/60 font-mono text-xs font-bold text-stone-100">
                      ${escapeHtml(getInitials(item.name))}
                    </div>
                    <div class="min-w-0">
                      <h4 class="truncate text-sm font-bold text-white">${escapeHtml(item.name)}</h4>
                      ${item.email ? `<p class="truncate font-mono text-[11px] text-zinc-400">${escapeHtml(item.email)}</p>` : `<p class="font-mono text-[11px] text-zinc-500">Pengunjung</p>`}
                    </div>
                  </div>
                  <span class="shrink-0 font-mono text-[10px] text-zinc-500">${escapeHtml(item.createdAt || "")}</span>
                </div>

                <p class="mt-3 whitespace-pre-line text-sm leading-relaxed text-zinc-200">${escapeHtml(item.message)}</p>

                <div class="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                  <button type="button" data-reply-toggle="${escapeHtml(item.id)}" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-red-700/60 hover:bg-red-950/35 hover:text-white">
                    ${REPLY_ICON_SVG}
                    <span>Balas${replies.length ? ` (${replies.length})` : ""}</span>
                  </button>
                </div>

                ${repliesHtml}
                ${replyFormHtml}
              </article>`;
            })
            .join("");

          lastAddedId = null;
        };

        // Cross-tab instant live sync
        if (chatChannel) {
          chatChannel.onmessage = (event) => {
            if (event.data && event.data.type === "sync" && Array.isArray(event.data.entries)) {
              entries = mergeEntries(entries, normalizeEntries(event.data.entries));
              renderGuestbook();
            }
          };
        }
        window.addEventListener("storage", (event) => {
          if (event.key === STORAGE_KEY && event.newValue) {
            try {
              entries = mergeEntries(entries, normalizeEntries(JSON.parse(event.newValue)));
              renderGuestbook();
            } catch (_) {}
          }
        });

        if (refreshBtn) {
          refreshBtn.addEventListener("click", () => {
            refreshBtn.classList.add("animate-spin");
            setTimeout(() => refreshBtn.classList.remove("animate-spin"), 500);
            if (hasCloudSync) {
              syncFromCloud(false);
            } else {
              try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) entries = mergeEntries(entries, normalizeEntries(JSON.parse(raw)));
              } catch (_) {}
              renderGuestbook();
              showToast("Live Chat sudah paling baru.");
            }
          });
        }

        // Delegate open reply, cancel, and reply submission for anyone
        if (listEl) {
          listEl.addEventListener("click", (e) => {
            const replyBtn = e.target.closest("[data-reply-toggle]");
            if (replyBtn) {
              const id = replyBtn.getAttribute("data-reply-toggle");
              openReplyId = openReplyId === id ? null : id;
              renderGuestbook();
              if (openReplyId) {
                const formEl = listEl.querySelector(`[data-reply-form="${id}"]`);
                if (formEl) {
                  const authorEl = formEl.querySelector(".reply-author");
                  const inputEl = formEl.querySelector(".reply-input");
                  if (authorEl && !authorEl.value.trim()) authorEl.focus();
                  else if (inputEl) inputEl.focus();
                }
              }
              return;
            }
            const cancelBtn = e.target.closest("[data-reply-cancel]");
            if (cancelBtn) {
              openReplyId = null;
              renderGuestbook();
            }
          });

          listEl.addEventListener("submit", (e) => {
            const replyForm = e.target.closest("[data-reply-form]");
            if (!replyForm) return;
            e.preventDefault();
            const id = replyForm.getAttribute("data-reply-form");
            const authorInput = replyForm.querySelector(".reply-author");
            const textarea = replyForm.querySelector(".reply-input");
            const author = authorInput ? authorInput.value.trim() : "";
            const text = textarea ? textarea.value.trim() : "";
            if (author.length < 2) {
              if (authorInput) authorInput.focus();
              showToast("Isi nama kamu dulu (minimal 2 karakter).");
              return;
            }
            if (!text) {
              if (textarea) textarea.focus();
              return;
            }
            setSavedVisitorName(author);
            const target = entries.find((item) => item.id === id);
            if (target) {
              if (!Array.isArray(target.replies)) target.replies = [];
              const repId = "rep-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
              target.replies.push({
                id: repId,
                author,
                text,
                createdAt: formatNow(),
                ts: Date.now(),
              });
              lastAddedId = repId;
              saveEntries(true);
              pushEntryToCloud(target);
              openReplyId = null;
              renderGuestbook();
              showToast(`Balasan dari ${author} berhasil dikirim!`);
            }
          });
        }

        const form = document.getElementById("contact-form");
        const nameInput = document.getElementById("contact-name");
        const emailInput = document.getElementById("contact-email");
        const msgInput = document.getElementById("contact-message");
        const errName = document.getElementById("err-name");
        const errEmail = document.getElementById("err-email");
        const errMsg = document.getElementById("err-message");
        const submitBtn = document.getElementById("contact-submit-btn");
        const submitText = document.getElementById("submit-btn-text");

        if (nameInput && !nameInput.value) {
          const prevName = getSavedVisitorName();
          if (prevName) nameInput.value = prevName;
        }

        if (msgInput && form) {
          msgInput.addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
              e.preventDefault();
              form.requestSubmit();
            }
          });
        }

        if (form) {
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const msg = msgInput.value.trim();
            let valid = true;

            if (name.length < 2) {
              errName.textContent = "Nama minimal 2 karakter.";
              errName.classList.remove("hidden");
              valid = false;
            } else {
              errName.classList.add("hidden");
            }

            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              errEmail.textContent = "Format Gmail/email tidak valid (atau kosongkan saja).";
              errEmail.classList.remove("hidden");
              valid = false;
            } else {
              errEmail.classList.add("hidden");
            }

            if (msg.length < 2) {
              errMsg.textContent = "Tulis pesan minimal 2 karakter.";
              errMsg.classList.remove("hidden");
              valid = false;
            } else {
              errMsg.classList.add("hidden");
            }

            if (!valid) return;

            setSavedVisitorName(name);
            submitBtn.disabled = true;
            submitText.textContent = "Mengirim...";

            const newId = "gb-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
            const newEntry = {
              id: newId,
              name,
              email,
              message: msg,
              createdAt: formatNow(),
              ts: Date.now(),
              replies: [],
            };

            entries.unshift(newEntry);
            lastAddedId = newId;
            saveEntries(true);
            pushEntryToCloud(newEntry);
            renderGuestbook();
            msgInput.value = "";
            submitBtn.disabled = false;
            submitText.textContent = "Kirim ke Live Chat";
            showToast(`Pesan dari ${name} langsung tampil di Live Chat!`);

            const wall = document.getElementById("guestbook-wall");
            if (wall) {
              if (window.__lenis) {
                window.__lenis.scrollTo(wall, { offset: -90, duration: 0.75 });
              } else {
                wall.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }
            }
          });
        }

        if (hasCloudSync) {
          setStatusLabel("Live Global");
          syncFromCloud(true);
          let pollTimer = null;
          const startPolling = () => {
            if (pollTimer) clearInterval(pollTimer);
            pollTimer = setInterval(() => {
              if (!document.hidden) syncFromCloud(true);
            }, LIVE_CHAT_CONFIG.pollIntervalMs);
          };
          startPolling();
          document.addEventListener("visibilitychange", () => {
            if (!document.hidden) syncFromCloud(true);
          });
        } else {
          setStatusLabel("Live Aktif");
        }

        renderGuestbook();
      }


  window.initContact = initContact;
})();
