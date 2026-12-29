/* ==========================================================================
   fawwaz.sh — Daylight Section Controller
   Single source of truth: window.PORTFOLIO_DATA (data.js).
   Zero external dependencies.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const I18N = {
    id: {
      skip: "Lewati ke potongan arsitektur",
      "nav.floors": "Karya",
      "nav.topology": "Topologi",
      "nav.ledger": "Pengalaman",
      "nav.credential": "AWS Cert",
      "nav.contact": "Kontak",
      "hero.role": "Cloud & DevOps Engineer · Web Development",
      "hero.lead":
        "Membangun server Linux, jaringan Docker terisolasi, dan pipeline otomatisasi produksi — dirancang dengan ketelitian struktural dari kode hingga observabilitas.",
      "hero.cta": "Jelajahi Karya →",
      "hero.metaTitle": "Terbuka untuk peluang",
      "hero.metaSub": "Cloud, DevOps & Web Engineering",
      "hero.elevLabel": "POTONGAN SISTEM / LVL 01–03",
      "hero.elevHint": "Klik lantai untuk lompat ke studi kasus",
      "sun.label": "Sudut Cahaya",
      "sun.morning": "Pagi · 07:00 WIB · Jadwal harian n8n",
      "sun.noon": "Siang · 12:00 WIB · Sorotan vertikal penuh",
      "sun.dusk": "Sore · 17:30 WIB · Cahaya rendah hangat",
      "sun.night": "Malam · 22:00 WIB · Mode gelap observabilitas",
      "floors.title": "Karya & Studi Kasus",
      "floors.sub":
        "Disusun sebagai potongan lantai dari otomatisasi harian hingga lapisan infrastruktur inti. Seluruh bukti berasal dari eksekusi nyata.",
      "topo.title": "Potongan Topologi Langsung",
      "topo.sub":
        "Pilih arsitektur lalu klik tiap node untuk memeriksa konfigurasi keamanan, jaringan internal, dan alur otomatisasi aslinya.",
      "ledger.title": "Pengalaman & Fondasi",
      "ledger.lead":
        "Menggabungkan disiplin infrastruktur Linux dan keamanan jaringan dengan kemampuan membangun antarmuka web modern — seluruhnya diuji pada container produksi nyata.",
      "stack.title": "Indeks Teknologi",
      "contact.title": "Bangun sistem yang rapi & tahan banting.",
      "contact.sub":
        "Terbuka untuk peluang Cloud, DevOps, otomatisasi infrastruktur, dan kolaborasi web engineering.",
      "footer.top": "Kembali ke atas ↑",
      "lightbox.close": "Tutup",
      "lightbox.prev": "Sebelumnya",
      "lightbox.next": "Berikutnya",
      filterAll: "Semua",
      filterInfra: "Cloud & Infra",
      filterAuto: "Otomatisasi",
      filterWeb: "Web Tool",
      openCaseStudy: "Buka Studi Kasus →",
      openDetail: "Ringkasan & Bukti",
      liveDemo: "Live Demo ↗",
      github: "GitHub ↗",
      zoom: "Perbesar",
      proofs: "bukti",
      repoPending: "Repo & demo belum dipublikasikan",
      role: "Peran",
      problem: "Masalah",
      solution: "Solusi",
      result: "Hasil Terverifikasi",
      gallery: "Tangkapan Layar & Bukti",
      articles: "Artikel Teknis",
      credDesc:
        "Memvalidasi fondasi arsitektur cloud AWS, model keamanan bersama, layanan inti (compute, storage, networking, database), dan operasional cloud.",
      credValidity: "Amazon Web Services · Berlaku 4 Agu 2026 – 4 Agu 2029",
      credActive: "Aktif",
      credFlipHint: "Klik kartu untuk membalik & melihat ID verifikasi",
      credBackLabel: "Verifikasi Resmi",
      credTapBack: "Klik kembali ↺",
      copy: "Salin ID",
      copied: "Validation ID disalin",
      viewPdf: "Lihat Sertifikat PDF ↗",
      verifyAws: "Verifikasi di AWS ↗"
    },
    en: {
      skip: "Skip to architectural cross-section",
      "nav.floors": "Work",
      "nav.topology": "Topology",
      "nav.ledger": "Experience",
      "nav.credential": "AWS Cert",
      "nav.contact": "Contact",
      "hero.role": "Cloud & DevOps Engineer · Web Development",
      "hero.lead":
        "Building Linux servers, isolated Docker networks, and production automation pipelines — engineered with structural clarity from code to observability.",
      "hero.cta": "Explore Work →",
      "hero.metaTitle": "Open to opportunities",
      "hero.metaSub": "Cloud, DevOps & Web Engineering",
      "hero.elevLabel": "SYSTEM SECTION / LVL 01–03",
      "hero.elevHint": "Click a floor to jump to its case study",
      "sun.label": "Sun Angle",
      "sun.morning": "Morning · 07:00 WIB · Daily n8n trigger",
      "sun.noon": "Noon · 12:00 WIB · Steep overhead light",
      "sun.dusk": "Dusk · 17:30 WIB · Low warm beam",
      "sun.night": "Night · 22:00 WIB · Dark observability mode",
      "floors.title": "Work & Case Studies",
      "floors.sub":
        "Stacked as architectural floors from daily automation down to core infrastructure. Every claim is backed by live execution captures.",
      "topo.title": "Live Topology Section",
      "topo.sub":
        "Switch architectures and click any node to inspect verified security rules, internal networks, and automation logic.",
      "ledger.title": "Experience & Foundation",
      "ledger.lead":
        "Combining Linux infrastructure discipline and network hardening with modern web engineering fluency — validated in live containerized labs.",
      "stack.title": "Stack Index",
      "contact.title": "Build systems that stay solid.",
      "contact.sub":
        "Open to Cloud, DevOps, infrastructure automation roles, and web engineering collaborations.",
      "footer.top": "Back to top ↑",
      "lightbox.close": "Close",
      "lightbox.prev": "Previous",
      "lightbox.next": "Next",
      filterAll: "All",
      filterInfra: "Cloud & Infra",
      filterAuto: "Automation",
      filterWeb: "Web Tool",
      openCaseStudy: "Open Case Study →",
      openDetail: "Details & Proof",
      liveDemo: "Live Demo ↗",
      github: "GitHub ↗",
      zoom: "Expand",
      proofs: "proofs",
      repoPending: "Repo & demo not yet published",
      role: "Role",
      problem: "Problem",
      solution: "Solution",
      result: "Verified Result",
      gallery: "Screenshots & Proof",
      articles: "Technical Articles",
      credDesc:
        "Validates core AWS cloud architecture knowledge, the shared responsibility security model, core services (compute, storage, networking, database), and cloud operations.",
      credValidity: "Amazon Web Services · Valid Aug 4, 2026 – Aug 4, 2029",
      credActive: "Active",
      credFlipHint: "Click card to flip & inspect verification ID",
      credBackLabel: "Official Verification",
      credTapBack: "Click to flip back ↺",
      copy: "Copy ID",
      copied: "Validation ID copied",
      viewPdf: "View Certificate PDF ↗",
      verifyAws: "Verify on AWS ↗"
    }
  };

  const EN_COMMITS = {
    "n8n-post-content": {
      short: "n8n Auto-Upload Pipeline",
      spec: "26 nodes · 07:00 WIB daily · Caddy 2 TLS",
      message:
        "26-node n8n pipeline behind Caddy 2 auto-HTTPS publishing bilingual short-form videos daily at 07:00 WIB to YouTube Shorts, Instagram Reels, and TikTok.",
      role: "Designed Docker Compose architecture, Caddy 2 reverse proxy, 26-node n8n flow, OAuth2 token rotation, and temp cleanup cron.",
      problem:
        "Manual uploads across 3 platforms risked duplicates. Meta rejects Google Drive links, TikTok requires a verified HTTPS domain with 24h token rotation, and n8n restricts local file access.",
      solution:
        "Deployed n8n behind Caddy 2 (auto Let's Encrypt + read-only /media/* without directory listing). Split YT_Status, IG_Status, and TT_Status columns in Google Sheets for idempotent retries, rotated TikTok tokens automatically, and added >2h cleanup cron.",
      result:
        "Runs daily at 07:00 WIB with zero duplicates on retries. Verified live across YouTube Shorts, Instagram Reels, and TikTok API v2 Inbox/Draft."
    },
    "reverse-proxy-simulation": {
      short: "VPS Reverse Proxy & Hardening",
      spec: "12 containers · 806 MiB / 1.9 GiB RAM · 5 internal nets",
      message:
        "Unified 12 containers (Laravel, Node.js, Go, 3 databases, Redis, Prometheus, Grafana) on a 2 GiB RAM VPS with 5 isolated internal networks and automated TLS.",
      role: "Designed Docker network topology, VPS hardening (UFW, Fail2ban, SSH keys), Nginx + Certbot TLS, DB backup-restore drills, and observability dashboards.",
      problem:
        "Running 3 web apps, 3 DB engines, Redis, and monitoring on a 2 vCPU / 2 GiB RAM VPS risks OOM kills, exposed DB ports, SSH brute-force attacks, and cAdvisor containerd issues.",
      solution:
        "Built default-deny Nginx (301 to HTTPS TLSv1.2/1.3, HTTP 444 for unknown hosts) behind UFW (22, 80, 443) and Fail2ban. Isolated DBs across 5 internal: true networks, applied mem_limit tuning (InnoDB 128M, WiredTiger 0.25GB, Redis LRU 64MB), and pointed cAdvisor at moby containerd socket.",
      result:
        "All 12 containers run concurrently at 806 MiB / 1.9 GiB RAM (~42%) and ~6.3% avg CPU. SSH brute-force IPs get auto-banned and all 3 DB DROP & restore drills succeeded."
    },
    "jenkinsfile-generator": {
      short: "Self-Service Jenkinsfile Generator",
      spec: "Zero-backend 4-step wizard · Live on Vercel",
      message:
        "Client-side 4-step wizard generating Jenkinsfile, Dockerfile, and gitleaks.toml templates aligned with Jenkins Shared Library standards.",
      role: "Designed wizard flow, implemented Groovy/Jenkinsfile generator in HTML/CSS/JS, and shipped to Vercel.",
      problem:
        "Hand-writing DevSecOps Jenkinsfiles and Docker configs for Laravel, Node.js, and Go projects is error-prone and slows CI/CD setup.",
      solution:
        "Created a dependency-free browser wizard with MVP-to-Enterprise presets, Gitleaks, Trivy, Hadolint, Docker Buildx toggles, stage preview, and one-click export.",
      result:
        "Accelerates standardized CI/CD scaffolding via copy/download actions and runs live on Vercel."
    },
    "infak-management-system": {
      short: "Infak Management System",
      spec: "Web app · Masjid & Madrasah Assajjad",
      message:
        "Web application for recording and summarizing infak cash flows to support transparent operations at Masjid and Madrasah Assajjad.",
      role: "Built transaction forms, validation, balance calculations, and web-based report summaries.",
      problem:
        "Manual cash logging complicated routine reconciliation and transparent reporting.",
      solution:
        "Designed a structured web app with income entry, grouping, and readable operational summaries.",
      result:
        "Streamlined bookkeeping and operational reporting for Masjid and Madrasah Assajjad."
    },
    "aws-restart": {
      date: "Jun 2026 – Present",
      roleTitle: "Cloud Computing Intensive Training",
      description:
        "Hands-on intensive cloud program covering Linux administration, Python scripting, networking, cloud security, relational databases, and core AWS services."
    },
    "teknisi-internship": {
      date: "2025",
      roleTitle: "Hardware & Network Support",
      title: "Computer & Printer Technician (Internship)",
      description:
        "Field experience in computer and printer assembly, diagnostics, preventive maintenance, and basic network troubleshooting."
    }
  };

  const FLOOR_META = [
    { id: "n8n-post-content", code: "FL 03", tagId: "AUTOMATION", tagEn: "AUTOMATION", cat: "automation", beamX: "58%", mini: ["C", "S", "T"] },
    { id: "reverse-proxy-simulation", code: "FL 02", tagId: "INFRA", tagEn: "INFRA", cat: "infra", beamX: "46%", mini: ["N", "D", "G"] },
    { id: "jenkinsfile-generator", code: "FL 01", tagId: "WEB TOOL", tagEn: "WEB TOOL", cat: "web", beamX: "34%", mini: ["1", "2", "3", "4"] },
    { id: "infak-management-system", code: "GR 00", tagId: "WEB APP", tagEn: "WEB APP", cat: "web", beamX: "48%", mini: [] }
  ];

  const ID_SHORT = {
    "n8n-post-content": {
      short: "n8n Auto-Upload Pipeline",
      spec: "26 node · 07:00 WIB harian · Caddy 2 TLS"
    },
    "reverse-proxy-simulation": {
      short: "VPS Reverse Proxy & Hardening",
      spec: "12 container · 806 MiB / 1.9 GiB RAM · 5 jaringan internal"
    },
    "jenkinsfile-generator": {
      short: "Self-Service Jenkinsfile Generator",
      spec: "Wizard 4 langkah tanpa backend · Live di Vercel"
    },
    "infak-management-system": {
      short: "Infak Management System",
      spec: "Aplikasi web · Masjid & Madrasah Assajjad"
    }
  };

  const EN_STACK_NAMES = {
    "Cloud & Linux": "Cloud & Linux",
    "Container & Reverse Proxy": "Containers & Reverse Proxy",
    "CI/CD & Otomatisasi": "CI/CD & Automation",
    "Data & Observability": "Data & Observability",
    "Scripting & Web": "Scripting & Web"
  };

  const TOPOLOGIES = {
    vps: {
      viewBox: "0 0 920 264",
      zones: [
        { x: 18, y: 14, w: 180, h: 234, label: "EDGE & HARDENING" },
        { x: 214, y: 14, w: 216, h: 234, label: "APP LAYER" },
        { x: 446, y: 14, w: 248, h: 234, label: "ISOLATED INTERNAL: TRUE" },
        { x: 710, y: 14, w: 192, h: 234, label: "OBSERVABILITY" }
      ],
      links: [
        { d: "M186 130 L226 74", cls: "arch-flow" },
        { d: "M186 130 L226 130", cls: "arch-flow" },
        { d: "M186 130 L226 188", cls: "arch-flow" },
        { d: "M418 74 L462 74", cls: "arch-flow--cool" },
        { d: "M418 130 L462 130", cls: "arch-flow--cool" },
        { d: "M418 188 L462 188", cls: "arch-flow--cool" },
        { d: "M682 130 L724 94", cls: "arch-flow--safe" },
        { d: "M682 130 L724 172", cls: "arch-flow--safe" }
      ],
      nodes: [
        {
          id: "nginx", x: 30, y: 88, w: 156, h: 84, badge: "GATEWAY", cls: "",
          title: "Nginx + Certbot", sub: "TLSv1.2/1.3 · UFW", metric: "Ports 22 · 80 · 443",
          idT: { tag: "Edge", title: "Nginx Default-Deny + UFW & Fail2ban", detail: "HTTP 301 ke HTTPS TLSv1.2/1.3, host asing langsung drop 444. Hanya port 22, 80, 443 dibuka lewat UFW dengan auto-ban SSH oleh Fail2ban." },
          enT: { tag: "Edge", title: "Nginx Default-Deny + UFW & Fail2ban", detail: "HTTP 301 to HTTPS TLSv1.2/1.3; unknown hosts drop with 444. UFW allows only ports 22, 80, 443 with automated Fail2ban SSH bans." }
        },
        {
          id: "laravel", x: 226, y: 44, w: 192, h: 58, badge: "WEB APP", cls: "",
          title: "Laravel Stack", sub: "mem_limit constrained", metric: "Proxy net only",
          idT: { tag: "App", title: "Container Laravel", detail: "Hanya terhubung ke reverse proxy dan jaringan internal database terkait — tanpa ekspos port database ke publik." },
          enT: { tag: "App", title: "Laravel Container", detail: "Connected only to Nginx and its dedicated internal DB network — zero exposed database ports." }
        },
        {
          id: "nodejs", x: 226, y: 108, w: 192, h: 58, badge: "API APP", cls: "",
          title: "Node.js Service", sub: "Non-root container", metric: "Reverse proxy TLS",
          idT: { tag: "App", title: "Container Node.js", detail: "Berjalan terpisah di VPS 2 vCPU / 2 GiB RAM dengan batas memori eksplisit agar terhindar dari OOM killer." },
          enT: { tag: "App", title: "Node.js Container", detail: "Runs isolated on a 2 vCPU / 2 GiB RAM VPS with explicit mem_limit constraints to prevent OOM kills." }
        },
        {
          id: "golang", x: 226, y: 172, w: 192, h: 58, badge: "SERVICE", cls: "",
          title: "Go Service", sub: "Lightweight runtime", metric: "5 internal nets",
          idT: { tag: "App", title: "Container Go", detail: "Layanan Go ringan di dalam topologi 5 jaringan Docker internal: true bersama Laravel dan Node.js." },
          enT: { tag: "App", title: "Go Container", detail: "Lightweight Go service segmented inside a 5-network internal: true Docker topology." }
        },
        {
          id: "dbs", x: 462, y: 44, w: 220, h: 112, badge: "DATA ENGINES", cls: "arch-node-badge--cool",
          title: "PostgreSQL · MySQL · Mongo", sub: "InnoDB 128M · WT 0.25GB", metric: "DROP & Restore OK",
          idT: { tag: "Data", title: "3 Engine Database Terisolasi", detail: "Tidak bisa di-resolve maupun diakses langsung dari nginx-proxy. Seluruh drill DROP TABLE & restore arsip gzip berhasil." },
          enT: { tag: "Data", title: "3 Isolated Database Engines", detail: "Unreachable and unresolvable from nginx-proxy. All 3 DROP TABLE & gzip backup restore drills passed." }
        },
        {
          id: "redis", x: 462, y: 168, w: 220, h: 62, badge: "CACHE", cls: "arch-node-badge--cool",
          title: "Redis Cache", sub: "Auth enabled · LRU 64MB", metric: "64 MB cap",
          idT: { tag: "Cache", title: "Redis LRU Cache", detail: "Dilindungi autentikasi dan kebijakan memori LRU 64 MB di dalam jaringan internal Docker." },
          enT: { tag: "Cache", title: "Redis LRU Cache", detail: "Protected with auth and capped at a 64 MB LRU policy inside Docker's internal network." }
        },
        {
          id: "prom", x: 724, y: 58, w: 166, h: 72, badge: "METRICS", cls: "arch-node-badge--safe",
          title: "Prometheus · cAdvisor", sub: "moby containerd sock", metric: "CPU ~6.3% avg",
          idT: { tag: "Metrics", title: "Prometheus, cAdvisor & Node Exporter", detail: "cAdvisor diarahkan ke socket containerd namespace moby agar seluruh metrik 12 container terbaca." },
          enT: { tag: "Metrics", title: "Prometheus, cAdvisor & Node Exporter", detail: "cAdvisor binds directly to the moby containerd socket to scrape all 12 containers cleanly." }
        },
        {
          id: "grafana", x: 724, y: 146, w: 166, h: 72, badge: "DASHBOARD", cls: "arch-node-badge--safe",
          title: "Grafana", sub: "Live host & app stats", metric: "806 MiB / 1.9 GiB",
          idT: { tag: "Dashboard", title: "Grafana Live Dashboard", detail: "12 container berjalan stabil di 806 MiB / 1.9 GiB RAM (~42%) dan CPU rata-rata ~6.3%." },
          enT: { tag: "Dashboard", title: "Grafana Live Dashboard", detail: "All 12 containers run steadily at 806 MiB / 1.9 GiB RAM (~42%) and ~6.3% avg CPU." }
        }
      ],
      defaultNode: "nginx"
    },
    n8n: {
      viewBox: "0 0 920 264",
      zones: [
        { x: 18, y: 14, w: 196, h: 234, label: "TRIGGER & STATE" },
        { x: 230, y: 14, w: 204, h: 234, label: "TLS MEDIA PROXY" },
        { x: 450, y: 14, w: 256, h: 234, label: "PARALLEL PUBLISH" },
        { x: 722, y: 14, w: 180, h: 234, label: "HYGIENE" }
      ],
      links: [
        { d: "M198 86 L242 130", cls: "arch-flow" },
        { d: "M198 180 L242 130", cls: "arch-flow--cool" },
        { d: "M420 130 L466 66", cls: "arch-flow" },
        { d: "M420 130 L466 130", cls: "arch-flow" },
        { d: "M420 130 L466 196", cls: "arch-flow" },
        { d: "M692 66 L734 130", cls: "arch-flow--safe" },
        { d: "M692 130 L734 130", cls: "arch-flow--safe" },
        { d: "M692 196 L734 130", cls: "arch-flow--safe" }
      ],
      nodes: [
        {
          id: "cron", x: 32, y: 50, w: 166, h: 72, badge: "SCHEDULE", cls: "",
          title: "n8n 26-Node Flow", sub: "Daily trigger", metric: "07:00 WIB",
          idT: { tag: "Trigger", title: "Jadwal Otomatis 07:00 WIB", detail: "Pipeline 26 node berjalan otomatis setiap hari pukul 07:00 WIB via Docker Compose di VPS Linux." },
          enT: { tag: "Trigger", title: "Daily 07:00 WIB Schedule", detail: "26-node workflow triggers automatically daily at 07:00 WIB inside Docker Compose." }
        },
        {
          id: "sheets", x: 32, y: 144, w: 166, h: 72, badge: "STATE", cls: "arch-node-badge--cool",
          title: "Google Sheets", sub: "YT / IG / TT flags", metric: "Idempotent retry",
          idT: { tag: "State", title: "Status Terpisah Per Platform", detail: "Kolom YT_Status, IG_Status, TT_Status mencegah dobel upload saat cabang tertentu diulang." },
          enT: { tag: "State", title: "Per-Platform Status Columns", detail: "Separate YT_Status, IG_Status, TT_Status columns ensure zero duplicates on retries." }
        },
        {
          id: "caddy", x: 242, y: 84, w: 178, h: 92, badge: "REVERSE PROXY", cls: "",
          title: "Caddy 2 Auto-HTTPS", sub: "/media/* read-only", metric: "No dir listing",
          idT: { tag: "Edge", title: "Caddy 2 + Verified /media/* Route", detail: "Let's Encrypt otomatis menyajikan rute read-only /media/* tanpa directory listing untuk Meta dan TikTok API." },
          enT: { tag: "Edge", title: "Caddy 2 + Verified /media/* Route", detail: "Auto Let's Encrypt serves read-only /media/* with no directory listing for Meta & TikTok APIs." }
        },
        {
          id: "yt", x: 466, y: 36, w: 226, h: 58, badge: "PLATFORM 01", cls: "",
          title: "YouTube Shorts", sub: "OAuth2 API upload", metric: "Live verified",
          idT: { tag: "YouTube", title: "YouTube Shorts Auto-Upload", detail: "Terbukti tayang otomatis di YouTube Studio (26 Des 2026) tanpa hardcoded secrets." },
          enT: { tag: "YouTube", title: "YouTube Shorts Auto-Upload", detail: "Verified live in YouTube Studio (Dec 26, 2026) with zero hardcoded secrets." }
        },
        {
          id: "ig", x: 466, y: 102, w: 226, h: 58, badge: "PLATFORM 02", cls: "",
          title: "Instagram Reels", sub: "Meta Graph API v21.0", metric: "Permanent Token",
          idT: { tag: "Instagram", title: "Meta Graph API v21.0", detail: "System User Token permanen menarik video langsung dari URL HTTPS Caddy 2." },
          enT: { tag: "Instagram", title: "Meta Graph API v21.0", detail: "Permanent System User Token pulls media straight from the verified Caddy 2 URL." }
        },
        {
          id: "tt", x: 466, y: 168, w: 226, h: 58, badge: "PLATFORM 03", cls: "",
          title: "TikTok API v2", sub: "PULL_FROM_URL · Draft", metric: "24h token rotation",
          idT: { tag: "TikTok", title: "TikTok API v2 Inbox/Draft", detail: "URL prefix Caddy terverifikasi dengan rotasi access token otomatis tiap 24 jam ke tab privat." },
          enT: { tag: "TikTok", title: "TikTok API v2 Inbox/Draft", detail: "Verified Caddy URL prefix with automated 24h access token rotation into a private tab." }
        },
        {
          id: "cleanup", x: 734, y: 88, w: 156, h: 84, badge: "CLEANUP", cls: "arch-node-badge--safe",
          title: "Auto Cleanup", sub: "Temp video sweep", metric: "Purge > 2h",
          idT: { tag: "Hygiene", title: "Pembersihan File > 2 Jam", detail: "Cron menghapus file sementara di atas 2 jam agar ruang disk VPS selalu bersih." },
          enT: { tag: "Hygiene", title: "Temp Cleanup (> 2 Hours)", detail: "Cron purges temporary videos older than 2 hours to keep VPS disk usage lean." }
        }
      ],
      defaultNode: "caddy"
    }
  };

  let state = {
    lang: document.documentElement.getAttribute("lang") === "en" ? "en" : "id",
    sun: document.documentElement.getAttribute("data-sun") || "morning",
    filter: "all",
    arch: "vps",
    archNode: "nginx",
    litFloor: "n8n-post-content",
    credFlipped: false,
    activeShot: {},
    lightbox: { shots: [], index: 0 },
    lastFocus: null
  };

  function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || k; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function byId(id) { return DATA.commits.find((c) => c.id === id); }
  function localize(c) {
    const en = state.lang === "en" ? EN_COMMITS[c.id] || {} : {};
    const sh = ID_SHORT[c.id] || {};
    return {
      ...c,
      title: en.title || c.title,
      short: en.short || sh.short || c.title,
      spec: en.spec || sh.spec || "",
      date: en.date || c.date,
      roleTitle: en.roleTitle || c.roleTitle,
      message: en.message || c.message,
      role: en.role || c.role,
      problem: en.problem || c.problem,
      solution: en.solution || c.solution,
      result: en.result || c.result,
      description: en.description || c.description
    };
  }

  /* --- Sun Atmosphere Engine --- */
  function applySun(mode) {
    state.sun = mode;
    document.documentElement.setAttribute("data-sun", mode);
    document.documentElement.setAttribute("data-theme", mode === "night" ? "dark" : "light");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = mode === "night" ? "#0E1218" : mode === "dusk" ? "#EFE3D4" : "#F4F1EA";
    try { localStorage.setItem("fawwaz-sun", mode); } catch (e) {}
    document.querySelectorAll("[data-sun-mode]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.sunMode === mode));
    });
    const cap = document.getElementById("sun-caption");
    if (cap) cap.textContent = t("sun." + mode);
  }

  function renderDrawerSun() {
    const wrap = document.getElementById("drawer-sun-pills");
    if (!wrap) return;
    wrap.innerHTML = [
      ["morning", "07:00"], ["noon", "12:00"], ["dusk", "17:30"], ["night", "22:00"]
    ].map(([m, lbl]) =>
      `<button type="button" class="sun-btn" data-sun-mode="${m}" aria-pressed="${state.sun === m}">${lbl}</button>`
    ).join("");
  }

  /* --- Interactive Hero 3-Floor Cross-Section --- */
  function renderBuilding() {
    const wrap = document.getElementById("building-floors");
    if (!wrap) return;
    const items = FLOOR_META.slice(0, 3);
    wrap.innerHTML = items.map((fm) => {
      const raw = byId(fm.id);
      if (!raw) return "";
      const c = localize(raw);
      const lit = state.litFloor === fm.id;
      const diag = fm.mini.map((m, i) =>
        `<span class="mini-box">${esc(m)}</span>${i < fm.mini.length - 1 ? '<span class="mini-dash"></span>' : ""}`
      ).join("");
      return `
        <a href="#floor-${esc(fm.id)}" class="b-floor ${lit ? "is-lit" : ""}" data-floor-hover="${esc(fm.id)}" data-beam-x="${fm.beamX}">
          <span class="b-floor-code">${esc(fm.code)}</span>
          <div>
            <div class="b-floor-title">${esc(c.short)}</div>
            <div class="b-floor-spec">${esc(c.spec)}</div>
          </div>
          <div class="b-floor-diagram" aria-hidden="true">${diag}</div>
        </a>`;
    }).join("");
    const activeMeta = items.find((m) => m.id === state.litFloor) || items[0];
    const bBeam = document.getElementById("building-beam");
    if (bBeam && activeMeta) bBeam.style.left = activeMeta.beamX;
  }

  /* --- Filter Tabs --- */
  function renderFilters() {
    const bar = document.getElementById("filter-tabs");
    if (!bar) return;
    const list = [
      ["all", t("filterAll")],
      ["infra", t("filterInfra")],
      ["automation", t("filterAuto")],
      ["web", t("filterWeb")]
    ];
    bar.innerHTML = list.map(([id, lbl]) =>
      `<button type="button" class="filter-btn" data-filter="${id}" aria-pressed="${state.filter === id}">${esc(lbl)}</button>`
    ).join("");
  }

  /* --- Full-Width Monumental Project Floors --- */
  function renderFloors() {
    const stack = document.getElementById("floors-stack");
    if (!stack) return;
    const stepLabels = state.lang === "en" ? ["Stack", "Security", "Docker", "Export"] : ["Stack", "Keamanan", "Docker", "Ekspor"];

    stack.innerHTML = FLOOR_META.map((fm) => {
      const raw = byId(fm.id);
      if (!raw) return "";
      const c = localize(raw);
      const hidden = state.filter !== "all" && state.filter !== fm.cat ? "is-hidden" : "";
      const shots = c.screenshots || [];
      const idx = state.activeShot[fm.id] || 0;
      const shot = shots[idx] || shots[0];
      const tags = (c.skills || []).slice(0, 5);
      const isCompact = shots.length === 0;

      let rightCol = "";
      if (shots.length > 0 && shot) {
        const thumbs = shots.length > 1 ? `
          <div class="thumb-row">
            ${shots.slice(0, 3).map((s, sIdx) => `
              <button type="button" class="thumb-btn" data-floor-shot="${esc(fm.id)}" data-shot-idx="${sIdx}" aria-pressed="${sIdx === idx}" aria-label="${esc(s.alt)}">
                <picture><source srcset="${esc(s.webp)}" type="image/webp"><img src="${esc(s.fallback)}" alt="" loading="lazy"></picture>
              </button>`).join("")}
            <span class="thumb-total">${shots.length} ${esc(t("proofs"))}</span>
          </div>` : "";
        rightCol = `
          <div class="floor-gallery">
            <button type="button" class="gallery-stage" data-open-lightbox="${esc(fm.id)}" data-lightbox-idx="${idx}" aria-label="${esc(t("zoom"))}: ${esc(shot.alt)}">
              <picture><source srcset="${esc(shot.webp)}" type="image/webp"><img src="${esc(shot.fallback)}" alt="${esc(shot.alt)}" loading="lazy"></picture>
              <span class="zoom-pill">${esc(t("zoom"))}</span>
            </button>
            ${thumbs}
          </div>`;
      } else if (fm.id === "jenkinsfile-generator") {
        rightCol = `
          <div class="pipe-strip" aria-hidden="true">
            ${stepLabels.map((lbl, i) => `
              <div class="pipe-node">
                <span class="pipe-circle">${i + 1}</span>
                <span class="pipe-name">${esc(lbl)}</span>
              </div>${i < stepLabels.length - 1 ? '<span class="pipe-sep">→</span>' : ""}`).join("")}
          </div>`;
      } else {
        rightCol = `
          <div class="infak-box">
            <div><span class="infak-k">${state.lang === "en" ? "Institution" : "Institusi"}</span><span class="infak-v">Masjid &amp; Madrasah Assajjad</span></div>
            <div><span class="infak-k">${state.lang === "en" ? "Scope" : "Cakupan"}</span><span class="infak-v">${state.lang === "en" ? "Cash logging & reports" : "Catat kas & rekap laporan"}</span></div>
          </div>`;
      }

      return `
        <article class="floor-row ${hidden}" id="floor-${esc(fm.id)}" data-category="${esc(fm.cat)}">
          <div class="floor-inner ${isCompact ? "floor-inner--compact" : ""}">
            <div class="floor-elev">
              <span class="floor-num">${esc(fm.code)}</span>
              <span class="floor-tag">${esc(state.lang === "en" ? fm.tagEn : fm.tagId)}</span>
            </div>

            <div class="floor-content">
              <h3 class="floor-title">${esc(c.title)}</h3>
              <p class="floor-spec">${esc(c.spec)}</p>
              <p class="floor-summary">${esc(c.message)}</p>
              <div class="floor-tags">${tags.map((g) => `<span class="f-tag">${esc(g)}</span>`).join("")}</div>
              <div class="floor-actions">
                ${c.links.caseStudy ? `<a href="${esc(c.links.caseStudy)}" class="f-btn-primary">${esc(t("openCaseStudy"))}</a>` : ""}
                ${c.links.demo ? `<a href="${esc(c.links.demo)}" target="_blank" rel="noopener noreferrer" class="f-btn-primary">${esc(t("liveDemo"))}</a>` : ""}
                <button type="button" class="f-btn-link" data-open-modal="${esc(fm.id)}">${esc(t("openDetail"))}</button>
                ${c.links.github ? `<a href="${esc(c.links.github)}" target="_blank" rel="noopener noreferrer" class="f-btn-quiet">${esc(t("github"))}</a>` : `<span class="f-btn-quiet">${esc(t("repoPending"))}</span>`}
              </div>
            </div>

            ${rightCol}
          </div>
        </article>`;
    }).join("");
  }

  /* --- Live Topology Section --- */
  function renderTopology() {
    const canvas = document.getElementById("topo-canvas");
    const inspector = document.getElementById("topo-inspector");
    if (!canvas || !inspector) return;
    const topo = TOPOLOGIES[state.arch] || TOPOLOGIES.vps;
    if (!topo.nodes.some((n) => n.id === state.archNode)) state.archNode = topo.defaultNode;

    document.querySelectorAll(".topo-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.arch === state.arch));
    });

    const zones = topo.zones.map((z) =>
      `<rect class="arch-zone" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8"></rect>
       <text class="arch-zone-label" x="${z.x + 12}" y="${z.y + 18}">${esc(z.label)}</text>`
    ).join("");
    const links = topo.links.map((l) =>
      `<path class="arch-link" d="${l.d}"></path><path class="arch-flow ${l.cls || ""}" d="${l.d}"></path>`
    ).join("");
    const nodes = topo.nodes.map((n) => {
      const sel = n.id === state.archNode;
      const cp = state.lang === "en" ? n.enT : n.idT;
      return `<g class="arch-node ${sel ? "is-selected" : ""}" data-arch-node="${esc(n.id)}" role="button" tabindex="0" aria-label="${esc(cp.title)}">
        <rect class="arch-node-bg" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8"></rect>
        <text class="arch-node-badge ${n.cls || ""}" x="${n.x + 12}" y="${n.y + 18}">${esc(n.badge)}</text>
        <text class="arch-node-title" x="${n.x + 12}" y="${n.y + 37}">${esc(n.title)}</text>
        <text class="arch-node-sub" x="${n.x + 12}" y="${n.y + n.h - 11}">${esc(n.sub)}</text>
      </g>`;
    }).join("");

    canvas.innerHTML = `<svg class="arch-svg" viewBox="${topo.viewBox}" role="img" aria-label="Interactive system topology">${zones}${links}${nodes}</svg>`;
    const active = topo.nodes.find((n) => n.id === state.archNode) || topo.nodes[0];
    const cp = state.lang === "en" ? active.enT : active.idT;
    inspector.innerHTML = `
      <span class="insp-tag">${esc(cp.tag)}</span>
      <div class="insp-body">
        <strong class="insp-title">${esc(cp.title)}</strong>
        <span class="insp-detail">${esc(cp.detail)}</span>
      </div>
      <span class="insp-metric">${esc(active.metric)}</span>`;
  }

  /* --- Experience & Stack --- */
  function renderLedger() {
    const expList = document.getElementById("exp-list");
    if (expList) {
      expList.innerHTML = DATA.commits.filter((c) => c.branch === "experience").map((raw) => {
        const c = localize(raw);
        return `
          <div class="exp-row">
            <span class="exp-date">${esc(c.date || "")}</span>
            <div>
              <div class="exp-title">${esc(c.title)}</div>
              ${c.roleTitle ? `<div class="exp-role">${esc(c.roleTitle)}</div>` : ""}
              <p class="exp-desc">${esc(c.description || c.message)}</p>
            </div>
          </div>`;
      }).join("");
    }
    const stackWrap = document.getElementById("stack-matrix");
    if (stackWrap) {
      stackWrap.innerHTML = DATA.skillGroups.map((g) => {
        const name = state.lang === "en" ? EN_STACK_NAMES[g.name] || g.name : g.name;
        return `
          <div class="stack-group">
            <div class="stack-name">${esc(name)}</div>
            <div class="stack-list">${esc(g.items.join(" · "))}</div>
          </div>`;
      }).join("");
    }
  }

  /* --- Physical 3D AWS CCP Card --- */
  function renderCredential() {
    const room = document.getElementById("cred-room");
    if (!room) return;
    const cert = DATA.commits.find((c) => c.branch === "certificate");
    if (!cert) return;
    room.innerHTML = `
      <div class="cred-info">
        <h2 class="cred-title" id="cred-heading">${esc(cert.title)}</h2>
        <p class="cred-desc">${esc(t("credDesc"))}</p>
        <p class="cred-validity">${esc(t("credValidity"))}</p>
        <div class="cred-id-bar">
          <code class="cred-id-code">${esc(cert.validationId)}</code>
          <button type="button" class="copy-btn" data-copy-id="${esc(cert.validationId)}">${esc(t("copy"))}</button>
        </div>
        <div class="cred-cta">
          <a href="${esc(cert.certificatePdf)}" target="_blank" rel="noopener noreferrer" class="cta-solid">${esc(t("viewPdf"))}</a>
          <a href="${esc(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="cta-ghost">${esc(t("verifyAws"))}</a>
        </div>
        <span class="cred-hint">↻ ${esc(t("credFlipHint"))}</span>
      </div>

      <div class="cred-3d-wrap">
        <button type="button" class="cred-stage ${state.credFlipped ? "is-flipped" : ""}" id="cred-stage" aria-pressed="${state.credFlipped}" aria-label="${esc(t("credFlipHint"))}">
          <div class="cred-face cred-front">
            <div class="cred-foil" aria-hidden="true"></div>
            <div class="cf-top">
              <span class="cf-chip" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2 4 6v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V6l-8-4Z"></path><path d="m9 12 2 2 4-4"></path></svg>
              </span>
              <span class="cf-pill">${esc(t("credActive"))}</span>
            </div>
            <div class="cf-mid">
              <div class="cf-issuer">Amazon Web Services</div>
              <div class="cf-name">${esc(cert.title)}</div>
            </div>
            <div class="cf-bot">
              <strong>Fawwaz Fadel Rahman</strong>
              <span class="cf-dates">2026 — 2029</span>
            </div>
          </div>

          <div class="cred-face cred-back">
            <div class="cb-bar"><span>${esc(t("credBackLabel"))}</span><span>AWS CCP</span></div>
            <div>
              <span class="mono-label">Validation ID</span>
              <div class="cb-id">${esc(cert.validationId)}</div>
              <div class="cb-meta"><span>Issued: 4 Agu 2026</span><span>Expires: 4 Agu 2029</span></div>
            </div>
            <div class="cb-foot"><span>aws.amazon.com/verification</span><span>${esc(t("credTapBack"))}</span></div>
          </div>
        </button>
      </div>`;
  }

  /* --- Contact Footer Rows --- */
  function renderContacts() {
    const wrap = document.getElementById("contact-rows");
    if (!wrap) return;
    wrap.innerHTML = DATA.profile.contacts.map((c) => `
      <a class="contact-row" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
        <span class="c-name">${esc(c.label)}</span>
        <span class="c-val">${esc(c.value)} ↗</span>
      </a>`).join("");
  }

  /* --- Static i18n --- */
  function applyI18n() {
    document.documentElement.setAttribute("lang", state.lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
    });
  }

  /* --- Pointer Tilt (Desktop fine pointer only) --- */
  function bindTilt() {
    const ok = window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    document.querySelectorAll("[data-tilt], #cred-stage").forEach((el) => {
      if (el.dataset.tiltBound === "1") return;
      el.dataset.tiltBound = "1";
      const max = Number(el.dataset.tiltMax || 8);
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.classList.add("is-tilting");
        el.style.setProperty("--rx", `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* --- Scroll Rule, Sun Drift & Active Nav --- */
  function initScroll() {
    const rule = document.getElementById("scroll-rule");
    const ambient = document.getElementById("ambient-beam");
    const links = Array.from(document.querySelectorAll('.topnav a[href^="#"]'))
      .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
      .filter((x) => x.el);
    let busy = false;
    function tick() {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (rule) rule.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (ambient) ambient.style.left = `${(64 - ratio * 28).toFixed(1)}%`;
      const mid = window.scrollY + 140;
      let active = null;
      links.forEach((x) => { if (x.el.offsetTop <= mid) active = x; });
      links.forEach((x) => x.a.classList.toggle("is-active", x === active));
      busy = false;
    }
    window.addEventListener("scroll", () => {
      if (!busy) { busy = true; requestAnimationFrame(tick); }
    }, { passive: true });
    tick();
  }

  /* --- Modal, Lightbox, Drawer, Toast --- */
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  function openModal(id) {
    const raw = byId(id);
    if (!raw) return;
    const c = localize(raw);
    const fm = FLOOR_META.find((m) => m.id === id);
    state.lastFocus = document.activeElement;
    document.getElementById("modal-code").textContent = `${fm ? fm.code : ""} · ${c.spec}`;
    document.getElementById("modal-title").textContent = c.title;
    const shots = c.screenshots || [];
    const arts = (c.links && c.links.articles) || [];
    document.getElementById("modal-body").innerHTML = `
      ${c.role ? `<div class="m-block"><h3>${esc(t("role"))}</h3><p>${esc(c.role)}</p></div>` : ""}
      ${c.problem ? `<div class="m-block"><h3>${esc(t("problem"))}</h3><p>${esc(c.problem)}</p></div>` : ""}
      ${c.solution ? `<div class="m-block"><h3>${esc(t("solution"))}</h3><p>${esc(c.solution)}</p></div>` : ""}
      ${c.result ? `<div class="m-block"><h3>${esc(t("result"))}</h3><p>${esc(c.result)}</p></div>` : ""}
      ${shots.length ? `<div class="m-block"><h3>${esc(t("gallery"))}</h3><div class="m-gallery">${shots.map((s, i) => `
        <button type="button" class="m-shot" data-open-lightbox="${esc(id)}" data-lightbox-idx="${i}" aria-label="${esc(s.alt)}">
          <picture><source srcset="${esc(s.webp)}" type="image/webp"><img src="${esc(s.fallback)}" alt="${esc(s.alt)}" loading="lazy"></picture>
        </button>`).join("")}</div></div>` : ""}
      ${arts.length ? `<div class="m-block"><h3>${esc(t("articles"))}</h3><div class="m-articles">${arts.map((a) =>
        `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.label)} ↗</a>`
      ).join("")}</div></div>` : ""}
      <div class="m-actions">
        ${c.links && c.links.caseStudy ? `<a href="${esc(c.links.caseStudy)}" class="f-btn-primary">${esc(t("openCaseStudy"))}</a>` : ""}
        ${c.links && c.links.demo ? `<a href="${esc(c.links.demo)}" target="_blank" rel="noopener noreferrer" class="f-btn-primary">${esc(t("liveDemo"))}</a>` : ""}
        ${c.links && c.links.github ? `<a href="${esc(c.links.github)}" target="_blank" rel="noopener noreferrer" class="cta-ghost">${esc(t("github"))}</a>` : ""}
      </div>`;
    document.getElementById("project-modal").hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    const m = document.getElementById("project-modal");
    if (m.hidden) return;
    m.hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  function openLightbox(id, idx) {
    const c = byId(id);
    if (!c || !c.screenshots || !c.screenshots.length) return;
    state.lightbox = { shots: c.screenshots, index: Math.max(0, Math.min(idx, c.screenshots.length - 1)) };
    paintLightbox();
    document.getElementById("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close").focus();
  }
  function paintLightbox() {
    const { shots, index } = state.lightbox;
    const s = shots[index];
    if (!s) return;
    document.getElementById("lightbox-webp").srcset = s.webp;
    const img = document.getElementById("lightbox-img");
    img.src = s.fallback; img.alt = s.alt;
    document.getElementById("lightbox-caption").textContent = s.caption || s.alt;
    document.getElementById("lightbox-count").textContent = `${index + 1} / ${shots.length}`;
  }
  function stepLightbox(d) {
    const { shots, index } = state.lightbox;
    if (!shots.length) return;
    state.lightbox.index = (index + d + shots.length) % shots.length;
    paintLightbox();
  }
  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb.hidden) return;
    lb.hidden = true;
    if (document.getElementById("project-modal").hidden) document.body.style.overflow = "";
  }
  function setDrawer(open) {
    const dr = document.getElementById("mobile-drawer");
    dr.hidden = !open;
    dr.setAttribute("aria-hidden", String(!open));
    document.getElementById("menu-toggle").setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function renderAll() {
    applyI18n();
    renderDrawerSun();
    applySun(state.sun);
    renderBuilding();
    renderFilters();
    renderFloors();
    renderTopology();
    renderLedger();
    renderCredential();
    renderContacts();
    bindTilt();
  }

  /* --- Events --- */
  document.addEventListener("pointerover", (e) => {
    const fl = e.target.closest("[data-floor-hover]");
    if (fl && fl.dataset.floorHover !== state.litFloor) {
      state.litFloor = fl.dataset.floorHover;
      document.querySelectorAll(".b-floor").forEach((el) => {
        el.classList.toggle("is-lit", el.dataset.floorHover === state.litFloor);
      });
      const bBeam = document.getElementById("building-beam");
      if (bBeam) bBeam.style.left = fl.dataset.beamX;
    }
  });

  document.addEventListener("click", (e) => {
    const sunBtn = e.target.closest("[data-sun-mode]");
    if (sunBtn) { applySun(sunBtn.dataset.sunMode); return; }

    const langBtn = e.target.closest(".lang-btn");
    if (langBtn) {
      if (langBtn.dataset.lang !== state.lang) {
        state.lang = langBtn.dataset.lang;
        try { localStorage.setItem("fawwaz-lang", state.lang); } catch (err) {}
        renderAll();
      }
      return;
    }

    if (e.target.closest("#menu-toggle")) { setDrawer(true); return; }
    if (e.target.closest("[data-close-drawer]")) { setDrawer(false); return; }

    const fBtn = e.target.closest("[data-filter]");
    if (fBtn) { state.filter = fBtn.dataset.filter; renderFilters(); renderFloors(); return; }

    const tBtn = e.target.closest("[data-floor-shot][data-shot-idx]");
    if (tBtn) {
      const id = tBtn.dataset.floorShot;
      state.activeShot[id] = Number(tBtn.dataset.shotIdx);
      renderFloors();
      const im = document.querySelector(`#floor-${CSS.escape(id)} .gallery-stage img`);
      if (im) { im.classList.remove("is-swapping"); void im.offsetWidth; im.classList.add("is-swapping"); }
      return;
    }

    const archTab = e.target.closest("[data-arch]");
    if (archTab) {
      state.arch = archTab.dataset.arch;
      state.archNode = TOPOLOGIES[state.arch].defaultNode;
      renderTopology();
      return;
    }
    const archNode = e.target.closest("[data-arch-node]");
    if (archNode) { state.archNode = archNode.dataset.archNode; renderTopology(); return; }

    const cred = e.target.closest("#cred-stage");
    if (cred) {
      state.credFlipped = !state.credFlipped;
      cred.classList.toggle("is-flipped", state.credFlipped);
      cred.setAttribute("aria-pressed", String(state.credFlipped));
      return;
    }

    const modalBtn = e.target.closest("[data-open-modal]");
    if (modalBtn) { openModal(modalBtn.dataset.openModal); return; }
    if (e.target.closest("#modal-close") || e.target.closest('[data-close-modal="project"]')) { closeModal(); return; }

    const lbBtn = e.target.closest("[data-open-lightbox]");
    if (lbBtn) { openLightbox(lbBtn.dataset.openLightbox, Number(lbBtn.dataset.lightboxIdx || 0)); return; }
    if (e.target.closest("#lightbox-close") || e.target.closest('[data-close-modal="lightbox"]')) { closeLightbox(); return; }
    if (e.target.closest("#lightbox-prev")) { stepLightbox(-1); return; }
    if (e.target.closest("#lightbox-next")) { stepLightbox(1); return; }

    const cpBtn = e.target.closest("[data-copy-id]");
    if (cpBtn) {
      const val = cpBtn.dataset.copyId;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => toast(t("copied"))).catch(() => toast(val));
      } else toast(val);
    }
  });

  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    const m = document.getElementById("project-modal");
    const dr = document.getElementById("mobile-drawer");
    if (e.key === "Escape") {
      if (!lb.hidden) return closeLightbox();
      if (!m.hidden) return closeModal();
      if (!dr.hidden) return setDrawer(false);
    }
    const n = e.target.closest && e.target.closest("[data-arch-node]");
    if (n && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      state.archNode = n.dataset.archNode;
      renderTopology();
      return;
    }
    if (!lb.hidden) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  renderAll();
  initScroll();
})();

