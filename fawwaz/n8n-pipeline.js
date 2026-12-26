(() => {
    "use strict";

    const I18N = {
        id: {
            skip: "Lewati ke konten utama",
            "nav.back": "Kembali ke Portofolio",
            "nav.toc": "CASE STUDY",
            "nav.ch0": "00 / Arsitektur",
            "nav.ch1": "01 / Highlights",
            "nav.ch2": "02 / Bukti Live",
            "nav.ch3": "03 / Stack & Repo",
            "hero.badge": "CASE STUDY · AUTOMATION",
            "hero.title": "Multi-Platform Short-Video Auto-Upload Pipeline (n8n)",
            "hero.summary": "Pipeline otomatisasi self-hosted (workflow n8n + Caddy auto-HTTPS + Docker) untuk menjadwalkan dan meng-upload video vertikal bilingual (EN / ID) ke YouTube Shorts, Instagram Reels, dan TikTok dari satu antrean Google Sheets.",
            "hero.tldr1": "Reverse proxy Caddy 2 otomatis Let's Encrypt HTTPS + rute statis read-only /media/* tanpa directory listing.",
            "hero.tldr2": "Antrean idempotent per platform di Google Sheets (YT_Status, IG_Status, TT_Status) mencegah upload ganda.",
            "hero.tldr3": "Zero hardcoded secrets: token di tab privat + auto-rotate access_token TikTok 24 jam via refresh_token 1 tahun.",
            "hero.tldr4": "Pembatasan N8N_RESTRICT_FILE_ACCESS_TO=/files + cron cleanup host untuk file sementara > 2 jam.",
            "term.skip": "Skip",
            "kpi.nodes": "Workflow n8n Published",
            "kpi.platforms": "YouTube · Instagram · TikTok",
            "kpi.schedule": "Jadwal harian (Asia/Jakarta)",
            "kpi.proofs": "Tangkapan layar live bersih",
            "ch0.title": "Alur Kerja End-to-End (Drive → n8n → Caddy → 3 API)",
            "ch0.desc": "Klik setiap tahap di bawah untuk melihat peran teknis dan mekanisme keamanannya.",
            "ch1.title": "4 Keputusan Arsitektur Utama",
            "ch1.desc": "Dirancang agar aman dari kebocoran token, tahan retry lintas platform, dan ringan dijalankan di VPS.",
            "ch2.title": "6 Bukti Eksekusi Live (Bebas Secret)",
            "ch2.desc": "Semua tangkapan layar sudah diperiksa — tidak mengandung Client Secret, Access Token, Refresh Token, maupun ID Google Sheet. Klik gambar untuk pratinjau penuh.",
            "ch3.title": "Teknologi & Kode Sumber",
            "filter.all": "Semua (6)",
            "cta.note": "Seluruh cetak biru workflow yang telah disanitasi (tanpa token/secret) dan panduan setup tersedia di repository GitHub.",
            "cta.repo": "Lihat Repository GitHub",
            "lb.close": "Tutup pratinjau",
            "lb.prev": "Gambar sebelumnya",
            "lb.next": "Gambar berikutnya"
        },
        en: {
            skip: "Skip to main content",
            "nav.back": "Back to Portfolio",
            "nav.toc": "CASE STUDY",
            "nav.ch0": "00 / Architecture",
            "nav.ch1": "01 / Highlights",
            "nav.ch2": "02 / Live Proofs",
            "nav.ch3": "03 / Stack & Repo",
            "hero.badge": "CASE STUDY · AUTOMATION",
            "hero.title": "Multi-Platform Short-Video Auto-Upload Pipeline (n8n)",
            "hero.summary": "Self-hosted automation pipeline (n8n workflow + Caddy auto-HTTPS + Docker) that schedules and publishes bilingual vertical videos (EN / ID) to YouTube Shorts, Instagram Reels, and TikTok from a single Google Sheets queue.",
            "hero.tldr1": "Caddy 2 automated Let's Encrypt HTTPS reverse proxy + read-only /media/* static route with no directory listing.",
            "hero.tldr2": "Per-platform idempotent Google Sheets queue (YT_Status, IG_Status, TT_Status) prevents duplicate uploads.",
            "hero.tldr3": "Zero hardcoded secrets: tokens stored in a private tab + automated 24h TikTok access_token rotation via 1y refresh_token.",
            "hero.tldr4": "N8N_RESTRICT_FILE_ACCESS_TO=/files scoping + host cronjob pruning temp media older than 2 hours.",
            "term.skip": "Skip",
            "kpi.nodes": "Published n8n workflow",
            "kpi.platforms": "YouTube · Instagram · TikTok",
            "kpi.schedule": "Daily schedule (Asia/Jakarta)",
            "kpi.proofs": "Clean live proof captures",
            "ch0.title": "End-to-End Pipeline (Drive → n8n → Caddy → 3 APIs)",
            "ch0.desc": "Click any stage below to inspect its technical role and security boundary.",
            "ch1.title": "4 Core Architecture Highlights",
            "ch1.desc": "Built to avoid secret leaks, survive per-platform retries, and run cleanly on a self-hosted VPS.",
            "ch2.title": "6 Live Execution Proofs (Secret-Free)",
            "ch2.desc": "Every capture has been verified free of Client Secrets, Access Tokens, Refresh Tokens, and Google Sheet IDs. Click any image to zoom.",
            "ch3.title": "Tech Stack & Source Code",
            "filter.all": "All (6)",
            "cta.note": "The sanitized workflow blueprint (no tokens/secrets) and setup documentation live in the GitHub repository.",
            "cta.repo": "View GitHub Repository",
            "lb.close": "Close preview",
            "lb.prev": "Previous image",
            "lb.next": "Next image"
        }
    };

    const STAGES = [
        {
            step: "STAGE 01",
            title: "Drive & Sheets",
            sub: "Queue + Private Tokens",
            detail: {
                id: "Satu Google Sheet (tab queue & tab tokens privat di luar /media/) dan folder Google Drive menjadi sumber kebenaran jadwal, metadata bilingual (EN / ID), serta status terpisah YT_Status, IG_Status, dan TT_Status.",
                en: "A single Google Sheet (queue tab + private tokens tab outside /media/) and Google Drive folder act as the source of truth for schedules, bilingual metadata (EN / ID), and separate YT_Status, IG_Status, and TT_Status states."
            }
        },
        {
            step: "STAGE 02",
            title: "n8n Engine",
            sub: "26-Node Workflow",
            detail: {
                id: "Trigger Daily 07:00 WIB (Asia/Jakarta) atau Manual Trigger membaca antrean & tokens. Node Pick Next Pending memilih 1 episode PENDING, lalu membagi 3 cabang dengan guard idempotent dan pembatasan disk N8N_RESTRICT_FILE_ACCESS_TO=/files.",
                en: "Daily 07:00 WIB (Asia/Jakarta) or Manual Trigger reads queue & tokens. Pick Next Pending selects one PENDING episode and fans out across 3 idempotent branches scoped to N8N_RESTRICT_FILE_ACCESS_TO=/files."
            }
        },
        {
            step: "STAGE 03",
            title: "Caddy 2 Edge",
            sub: "Auto-HTTPS /media/*",
            detail: {
                id: "Menyediakan sertifikat Let's Encrypt TLS otomatis, dukungan WebSocket untuk editor n8n, serta rute statis read-only /media/* tanpa directory listing (terverifikasi TikTok) sehingga Meta & TikTok bisa menarik file .mp4 tanpa redirect Google Drive.",
                en: "Provides automated Let's Encrypt TLS, WebSocket proxying for the n8n editor, and a read-only /media/* static route with no directory listing (TikTok-verified) so Meta & TikTok pull .mp4 files directly without Google Drive redirects."
            }
        },
        {
            step: "STAGE 04",
            title: "3 Platform APIs",
            sub: "YT · IG · TikTok",
            detail: {
                id: "Upload biner langsung ke YouTube Data API v3, alur container + publish Reels via Meta Graph API v21.0, serta Inbox/Draft PULL_FROM_URL ke TikTok API v2 lengkap dengan auto-refresh access_token 24 jam.",
                en: "Direct binary upload to YouTube Data API v3, Reels container/publish flow via Meta Graph API v21.0, and TikTok API v2 Inbox/Draft PULL_FROM_URL with automated 24-hour access_token rotation."
            }
        }
    ];

    const HIGHLIGHTS = [
        {
            title: {
                id: "Automated TLS & Static Media Edge (Caddy 2)",
                en: "Automated TLS & Static Media Edge (Caddy 2)"
            },
            desc: {
                id: "Reverse proxy otomatis Let's Encrypt HTTPS + dukungan WebSocket untuk editor n8n + rute statis read-only /media/* (tanpa directory listing) agar Meta & TikTok bisa menarik file .mp4 / .jpg langsung tanpa kendala redirect Google Drive.",
                en: "Automated Let's Encrypt HTTPS reverse proxy, WebSocket support for the n8n editor, and a read-only /media/* static route (no directory listing) so Meta & TikTok pull .mp4 / .jpg files directly without Google Drive redirect issues."
            }
        },
        {
            title: {
                id: "Per-Platform Idempotent Queue",
                en: "Per-Platform Idempotent Queue"
            },
            desc: {
                id: "Tab queue di Google Sheets memisahkan status YT_Status, IG_Status, dan TT_Status (PENDING → UPLOADED / DONE). Saat 1 platform di-retry, platform yang sudah sukses otomatis dilewati.",
                en: "The Google Sheets queue tab separates YT_Status, IG_Status, and TT_Status (PENDING → UPLOADED / DONE). Retrying one platform automatically skips platforms that already succeeded."
            }
        },
        {
            title: {
                id: "Zero Hardcoded Secrets & OAuth2 Token Rotation",
                en: "Zero Hardcoded Secrets & OAuth2 Token Rotation"
            },
            desc: {
                id: "Token disimpan di tab privat tokens (tidak pernah di /media/). Cabang TikTok otomatis memperbarui access_token 24 jam menggunakan refresh_token 1 tahun dan menyimpan hasil rotasinya kembali ke Sheet.",
                en: "Tokens are stored in a private tokens tab (never inside /media/). The TikTok branch automatically refreshes its 24-hour access_token using a 1-year refresh_token and writes the rotated value back to the Sheet."
            }
        },
        {
            title: {
                id: "Defense-in-Depth Disk Cleanup",
                en: "Defense-in-Depth Disk Cleanup"
            },
            desc: {
                id: "N8N_RESTRICT_FILE_ACCESS_TO=/files di n8n + cronjob host untuk menghapus file media sementara > 2 jam tanpa mengaktifkan eksekusi shell di dalam container (serta menjaga file verifikasi .txt TikTok tetap utuh).",
                en: "N8N_RESTRICT_FILE_ACCESS_TO=/files in n8n paired with a host cronjob that removes temp media older than 2 hours without enabling shell execution inside the container (keeping the TikTok verification .txt intact)."
            }
        }
    ];

    const PROOFS = [
        {
            id: "01-workflow-published",
            cat: "workflow",
            w: 1315, h: 670,
            tag: "N8N · WORKFLOW PUBLISHED",
            caption: {
                id: "Canvas workflow n8n Published dengan jadwal Daily 07:00 WIB dan 3 cabang platform (YT, IG, TikTok).",
                en: "Published n8n workflow canvas with Daily 07:00 WIB trigger and 3 platform branches (YT, IG, TikTok)."
            }
        },
        {
            id: "02-workflow-execution-green",
            cat: "workflow",
            w: 1315, h: 670,
            tag: "EXECUTION · ALL GREEN",
            caption: {
                id: "Bukti eksekusi live hijau semua: cabang YT otomatis di-skip (false) karena sudah ter-upload, sementara IG & TikTok berjalan sukses.",
                en: "Live all-green execution proof: idempotent YT skip (false, already uploaded) while IG & TikTok complete cleanly."
            }
        },
        {
            id: "03-tiktok-domain-verified",
            cat: "tiktok",
            w: 1366, h: 768,
            tag: "TIKTOK · DOMAIN VERIFIED",
            caption: {
                id: "Verifikasi kepemilikan URL prefix Caddy /media/ di portal TikTok for Developers (Verified).",
                en: "TikTok for Developers URL prefix ownership verification for Caddy /media/ (Verified)."
            }
        },
        {
            id: "04-tiktok-api-ok",
            cat: "tiktok",
            w: 1366, h: 768,
            tag: "TIKTOK API V2 · CODE OK",
            caption: {
                id: "Respons sukses TikTok API v2 Inbox/Draft (code: ok, publish_id diterima via PULL_FROM_URL).",
                en: "Successful TikTok API v2 Inbox/Draft response (code: ok, publish_id returned via PULL_FROM_URL)."
            }
        },
        {
            id: "05-instagram-reel-live",
            cat: "instagram",
            w: 1315, h: 670,
            tag: "INSTAGRAM · REEL LIVE",
            caption: {
                id: "Bukti Instagram Reel (EP02) tayang live otomatis lewat Meta Graph API (real_path12, \"2 minutes ago\").",
                en: "Live Instagram Reel proof (EP02) published automatically via Meta Graph API (real_path12, \"2 minutes ago\")."
            }
        },
        {
            id: "06-youtube-studio-proof",
            cat: "youtube",
            w: 1366, h: 768,
            tag: "YOUTUBE STUDIO · UPLOADED",
            caption: {
                id: "Bukti video ter-upload otomatis ke YouTube Studio (26 Des 2026 Diupload) & pertumbuhan views channel (1.089 views).",
                en: "YouTube Studio proof showing automated upload (26 Des 2026 Diupload) alongside channel growth (1.089 views)."
            }
        }
    ];

    const TERM_LINES = [
        "[07:00 WIB] Trigger: Daily Schedule (Asia/Jakarta)",
        "→ Read Queue (3 items) · Read Tokens (2 items)",
        "→ Pick Next Pending: 1 episode selected",
        "├─ If YT Needed      → false (idempotent skip)",
        "├─ If IG Needed      → true  → Meta Graph v21.0 ✓",
        "└─ If TT Needed      → true  → Refresh OAuth2",
        "                              → PULL_FROM_URL",
        "                              → code: ok ✓",
        "All branches completed cleanly · 0 duplicate uploads"
    ];

    let lang = "id";
    let activeStage = 0;
    let activeFilter = "all";
    let lbList = PROOFS;
    let lbIdx = 0;
    let lbTrigger = null;
    let termTimer = null;

    const savedLang = (() => {
        try { return localStorage.getItem("fawwaz-lang"); } catch { return null; }
    })();
    if (savedLang === "en" || savedLang === "id") lang = savedLang;

    const termOut = document.getElementById("n8n-term-output");
    const termSkip = document.getElementById("n8n-term-skip");
    function finishTerm() {
        if (termTimer) { clearInterval(termTimer); termTimer = null; }
        if (termOut) termOut.textContent = TERM_LINES.join("\n");
    }
    function startTerm() {
        if (!termOut) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) { finishTerm(); return; }
        termOut.textContent = "";
        let line = 0;
        termTimer = setInterval(() => {
            if (line >= TERM_LINES.length) {
                clearInterval(termTimer);
                termTimer = null;
                return;
            }
            termOut.textContent += (line > 0 ? "\n" : "") + TERM_LINES[line];
            line += 1;
        }, 240);
    }
    if (termSkip) termSkip.addEventListener("click", finishTerm);

    function renderStages() {
        const host = document.getElementById("n8n-flow-grid");
        const kicker = document.getElementById("n8n-insp-kicker");
        const text = document.getElementById("n8n-insp-text");
        if (!host) return;
        host.replaceChildren();
        STAGES.forEach((st, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", String(i === activeStage));
            btn.className = `n8n-stage-btn${i === activeStage ? " is-active" : ""}`;
            const step = document.createElement("span");
            step.className = "n8n-stage-step mono";
            step.textContent = st.step;
            const title = document.createElement("span");
            title.className = "n8n-stage-title";
            title.textContent = st.title;
            const sub = document.createElement("span");
            sub.className = "n8n-stage-sub mono";
            sub.textContent = st.sub;
            btn.append(step, title, sub);
            btn.addEventListener("click", () => { activeStage = i; renderStages(); });
            host.append(btn);
        });
        const cur = STAGES[activeStage];
        if (kicker) kicker.textContent = `${cur.step} · ${cur.title.toUpperCase()}`;
        if (text) text.textContent = cur.detail[lang];
    }

    function renderHighlights() {
        const host = document.getElementById("n8n-highlights-grid");
        if (!host) return;
        host.replaceChildren();
        HIGHLIGHTS.forEach((item, i) => {
            const card = document.createElement("article");
            card.className = "surface-card n8n-highlight-card";
            const num = document.createElement("span");
            num.className = "n8n-highlight-num mono";
            num.textContent = `${String(i + 1).padStart(2, "0")} / ARCHITECTURE`;
            const title = document.createElement("h3");
            title.className = "n8n-highlight-title";
            title.textContent = item.title[lang];
            const desc = document.createElement("p");
            desc.className = "n8n-highlight-desc";
            desc.textContent = item.desc[lang];
            card.append(num, title, desc);
            host.append(card);
        });
    }

    function renderProofs() {
        const host = document.getElementById("n8n-proof-grid");
        if (!host) return;
        lbList = activeFilter === "all" ? PROOFS : PROOFS.filter((p) => p.cat === activeFilter);
        host.replaceChildren();
        lbList.forEach((pf, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "evidence-card";
            btn.setAttribute("aria-label", `${pf.tag}: ${pf.caption[lang]}`);
            const wrap = document.createElement("div");
            wrap.className = "evidence-thumb-wrap";
            const pic = document.createElement("picture");
            const src = document.createElement("source");
            src.type = "image/webp";
            src.srcset = `images/n8n-post-content/${pf.id}.webp`;
            const img = document.createElement("img");
            img.src = `images/n8n-post-content/${pf.id}.jpeg`;
            img.alt = pf.caption[lang];
            img.width = pf.w;
            img.height = pf.h;
            img.loading = "lazy";
            img.decoding = "async";
            pic.append(src, img);
            wrap.append(pic);
            const meta = document.createElement("div");
            meta.className = "evidence-meta";
            const tag = document.createElement("span");
            tag.className = "evidence-tag mono";
            tag.textContent = pf.tag;
            const cap = document.createElement("p");
            cap.className = "evidence-caption";
            cap.textContent = pf.caption[lang];
            meta.append(tag, cap);
            btn.append(wrap, meta);
            btn.addEventListener("click", () => openLightbox(idx, btn));
            host.append(btn);
        });
    }

    const lbEl = document.getElementById("n8n-lightbox");
    const lbBackdrop = document.getElementById("n8n-lb-backdrop");
    const lbClose = document.getElementById("n8n-lb-close");
    const lbPrev = document.getElementById("n8n-lb-prev");
    const lbNext = document.getElementById("n8n-lb-next");
    const lbWebp = document.getElementById("n8n-lb-webp");
    const lbImg = document.getElementById("n8n-lb-img");
    const lbBadge = document.getElementById("n8n-lb-badge");
    const lbCap = document.getElementById("n8n-lb-caption");
    const lbCounter = document.getElementById("n8n-lb-counter");

    function renderSlide() {
        const pf = lbList[lbIdx];
        if (!pf || !lbImg) return;
        const caption = pf.caption[lang];
        if (lbWebp) lbWebp.srcset = `images/n8n-post-content/${pf.id}.webp`;
        lbImg.src = `images/n8n-post-content/${pf.id}.jpeg`;
        lbImg.alt = caption;
        lbImg.width = pf.w;
        lbImg.height = pf.h;
        if (lbBadge) lbBadge.textContent = pf.tag;
        if (lbCap) lbCap.textContent = caption;
        if (lbCounter) lbCounter.textContent = `${String(lbIdx + 1).padStart(2, "0")} / ${String(lbList.length).padStart(2, "0")}`;
    }

    function openLightbox(idx, trigger) {
        if (!lbEl) return;
        lbIdx = (idx + lbList.length) % lbList.length;
        lbTrigger = trigger || document.activeElement;
        renderSlide();
        lbEl.hidden = false;
        document.body.style.overflow = "hidden";
        if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
        if (!lbEl || lbEl.hidden) return;
        lbEl.hidden = true;
        document.body.style.overflow = "";
        if (lbImg) lbImg.removeAttribute("src");
        if (lbTrigger && typeof lbTrigger.focus === "function") lbTrigger.focus({ preventScroll: true });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; renderSlide(); });
    if (lbNext) lbNext.addEventListener("click", () => { lbIdx = (lbIdx + 1) % lbList.length; renderSlide(); });
    if (lbEl) {
        lbEl.addEventListener("keydown", (e) => {
            if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
            else if (e.key === "ArrowLeft") { e.preventDefault(); lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; renderSlide(); }
            else if (e.key === "ArrowRight") { e.preventDefault(); lbIdx = (lbIdx + 1) % lbList.length; renderSlide(); }
        });
    }

    document.querySelectorAll("[data-proof-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeFilter = btn.getAttribute("data-proof-filter") || "all";
            document.querySelectorAll("[data-proof-filter]").forEach((b) => {
                b.classList.toggle("active", b === btn);
            });
            renderProofs();
        });
    });

    function applyLang(next) {
        lang = next === "en" ? "en" : "id";
        document.documentElement.lang = lang;
        try { localStorage.setItem("fawwaz-lang", lang); } catch {}
        const dict = I18N[lang];
        document.querySelectorAll("[data-n8n-i18n]").forEach((el) => {
            const key = el.getAttribute("data-n8n-i18n");
            if (key && dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll("[data-n8n-i18n-aria]").forEach((el) => {
            const key = el.getAttribute("data-n8n-i18n-aria");
            if (key && dict[key]) el.setAttribute("aria-label", dict[key]);
        });
        document.querySelectorAll("[data-n8n-lang]").forEach((btn) => {
            const isActive = btn.getAttribute("data-n8n-lang") === lang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });
        renderStages();
        renderHighlights();
        renderProofs();
        if (lbEl && !lbEl.hidden) renderSlide();
    }

    document.querySelectorAll("[data-n8n-lang]").forEach((btn) => {
        btn.addEventListener("click", () => applyLang(btn.getAttribute("data-n8n-lang")));
    });

    const themeBtn = document.getElementById("n8n-theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
            const next = cur === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", next);
            try { localStorage.setItem("fawwaz-theme", next); } catch {}
        });
    }

    // Active chapter scroll spy
    const chapters = Array.from(document.querySelectorAll(".cs-chapter[id]"));
    const spyLinks = Array.from(document.querySelectorAll("[data-spy]"));
    if ("IntersectionObserver" in window && chapters.length) {
        const obs = new IntersectionObserver((entries) => {
            const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
            if (!visible.length) return;
            const id = visible[0].target.id;
            spyLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("data-spy") === id));
        }, { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.4] });
        chapters.forEach((c) => obs.observe(c));
    }

    applyLang(lang);
    startTerm();
})();
