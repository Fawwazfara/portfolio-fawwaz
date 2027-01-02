/* ==========================================================================
   fawwaz.sh — Warm Illustrated Diorama & Interactive Studio Desk Controller
   Single factual data source: window.PORTFOLIO_DATA (data.js)
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const I18N = {
    id: {
      skip: "Lewati ke Isi",
      "nav.about": "Profil",
      "nav.work": "Dek Karya",
      "nav.contact": "Kontak",
      "hero.tapHint": "Ketuk Paus Docker, kemudi K8s, atau penguinnya. Semua punya cerita.",
      "profile.kicker": "Logbook & Profil Kru",
      "profile.role": "Cloud & DevOps Engineer",
      "profile.certLabel": "Sertifikasi",
      "profile.focusLabel": "Fokus",
      "profile.flipBtn": "Balik Kartu ↻",
      "profile.flipBack": "Ketuk balik ↺",
      "profile.dragHint": "Tarik kartu krunya.\nAtau ketuk untuk membalik.",
      "profile.preface":
        "Selamat datang di stasiun ekspedisi cloud saya. Di sini kamu akan menemukan infrastruktur, pipeline otomatisasi, dan web pilihan. <strong>Setiap bukti di sini saya uji dan jalankan sendiri di server nyata.</strong>",
      "profile.prefaceSub": "Tapi sebelumnya, izinkan saya memperkenalkan diri :)",
      "profile.greeting": "Hai, saya Fawwaz",
      "profile.aboutTitle": "Tentang Saya",
      "profile.bio":
        "Saya senang merancang sistem server dan otomatisasi yang tenang, aman, dan tahan banting di segala cuaca, ditopang fondasi kuat pada <mark>Linux, Docker, &amp; Cloud</mark> serta pemahaman web development dari kode hingga produksi.",
      "profile.expTitle": "Pengalaman",
      "profile.certTitle": "Sertifikasi",
      "profile.infraTools": "Infra & DevOps Tools",
      "profile.webTools": "Web & AI Tools",
      "profile.skillsTitle": "Keahlian",
      "desk.kicker": "Dek Navigasi Karya",
      "desk.title": "Semua Ada di Dek Kapal.",
      "desk.sub": "❄ Arahkan kursor ke satu instrumen di meja navigasi. Klik untuk melihat buktinya.",
      "desk.folderTitle": "AWS CCP &\nLogbook",
      "desk.openMe": "Buka\nAku ✦",
      "desk.chat1": "Halo, Fawwaz!",
      "desk.chat2": "Mau diskusi soal server / DevOps, boleh?",
      "desk.chat3": "Halo! Boleh, ceritakan saja.",
      "desk.chatInput": "Tulis pesan",
      "desk.p1": "VPS & Infra",
      "desk.p2": "n8n Pipeline",
      "desk.p3": "Bukti & Artikel",
      "desk.p4": "Infak Web App",
      "desk.p5": "Kontak Saya",
      "desk.p6": "Jenkinsfile",
      "desk.seeAll": "Atau <u>Lihat Semua Karya</u>",
      "contact.kicker": "Kontak",
      "contact.title": "Yuk, Berlayar Bareng",
      "contact.sub":
        "Punya server Linux, container Docker, pipeline otomatisasi, atau web yang perlu dibangun? Ceritakan ke saya. Saya juga terbuka untuk peluang kerja Cloud & DevOps.",
      "contact.copy": "Salin URL",
      "lightbox.close": "Tutup",
      "lightbox.prev": "Sebelumnya",
      "lightbox.next": "Berikutnya",
      copiedUrl: "URL portofolio disalin!",
      copiedId: "Validation ID AWS disalin!",
      allFound: "Yeay! Semua 10/10 cerita kru kutub ditemukan!",
      deskPenguinMsg: "Penguin penjaga dek: Klik instrumen apa saja di meja navigasi buat lihat bukti aslinya!",
      openCase: "Buka Studi Kasus Lengkap →",
      openDemo: "Buka Live Demo ↗",
      openGithub: "Lihat GitHub ↗",
      openDetail: "Lihat Detail & Bukti",
      role: "Peran",
      problem: "Masalah",
      solution: "Solusi",
      result: "Hasil Terverifikasi",
      gallery: "Bukti Tangkapan Layar",
      articles: "Artikel Teknis LinkedIn",
      repoPending: "Repo & demo belum dipublikasikan"
    },
    en: {
      skip: "Skip to Content",
      "nav.about": "Profile",
      "nav.work": "Deck Works",
      "nav.contact": "Contact",
      "hero.tapHint": "Tap the Docker Whale, K8s helm, or penguins. Every one has a story.",
      "profile.kicker": "Crew Logbook & Profile",
      "profile.role": "Cloud & DevOps Engineer",
      "profile.certLabel": "Certified",
      "profile.focusLabel": "Focus",
      "profile.flipBtn": "Flip Pass ↻",
      "profile.flipBack": "Tap to flip ↺",
      "profile.dragHint": "Drag the crew pass.\nOr tap to flip it.",
      "profile.preface":
        "Welcome to my Arctic cloud station. Here you'll find selected infrastructure labs, automation pipelines, and web builds. <strong>Every proof here was tested live on real servers.</strong>",
      "profile.prefaceSub": "But first, let me introduce myself :)",
      "profile.greeting": "Hi, I'm Fawwaz",
      "profile.aboutTitle": "About Me",
      "profile.bio":
        "I love crafting calm, secure, and resilient server infrastructure and automation for rough weather, backed by strong <mark>Linux, Docker, &amp; Cloud</mark> foundations plus end-to-end web fluency.",
      "profile.expTitle": "Experience",
      "profile.certTitle": "Certification",
      "profile.infraTools": "Infra & DevOps Tools",
      "profile.webTools": "Web & AI Tools",
      "profile.skillsTitle": "Skills",
      "desk.kicker": "Bridge Navigation Deck",
      "desk.title": "Everything Is on Deck.",
      "desk.sub": "❄ Hover over any instrument on the navigation table. Click to inspect proof.",
      "desk.folderTitle": "AWS CCP &\nLogbook",
      "desk.openMe": "Open\nMe ✦",
      "desk.chat1": "Hi, Fawwaz!",
      "desk.chat2": "Can we chat about a server / DevOps project?",
      "desk.chat3": "Hi! Sure, tell me all about it.",
      "desk.chatInput": "Write a message",
      "desk.p1": "VPS & Infra",
      "desk.p2": "n8n Pipeline",
      "desk.p3": "Proofs & Articles",
      "desk.p4": "Infak Web App",
      "desk.p5": "Contact Me",
      "desk.p6": "Jenkinsfile",
      "desk.seeAll": "Or <u>View All Works</u>",
      "contact.kicker": "Contact",
      "contact.title": "Let's Set Sail",
      "contact.sub":
        "Have a Linux server, Docker stack, automation pipeline, or web app to build? Tell me about it. I'm also open to Cloud & DevOps opportunities.",
      "contact.copy": "Copy URL",
      "lightbox.close": "Close",
      "lightbox.prev": "Previous",
      "lightbox.next": "Next",
      copiedUrl: "Portfolio URL copied!",
      copiedId: "AWS Validation ID copied!",
      allFound: "Awesome! You discovered all 10/10 Arctic crew stories!",
      deskPenguinMsg: "Deck guardian penguin: Click any instrument on the bridge table to inspect live proof!",
      openCase: "Open Full Case Study →",
      openDemo: "Open Live Demo ↗",
      openGithub: "View GitHub ↗",
      openDetail: "Details & Proofs",
      role: "Role",
      problem: "Problem",
      solution: "Solution",
      result: "Verified Result",
      gallery: "Verified Screenshots",
      articles: "LinkedIn Technical Articles",
      repoPending: "Repo & demo not yet published"
    }
  };

  /* --- 10 Interactive Penguin Stories (Matching Every Mascot in the Giant "F") --- */
  const MASCOT_STORIES = [
    {
      id: { title: "Paus Docker (Moby) · Penumpuk Container", text: "Ketuk lagi buat menumpuk container baru di punggung Moby! Di VPS nyata, 12 container berjalan beriringan hanya di 806 MiB RAM." },
      en: { title: "Docker Whale (Moby) · Container Stacker", text: "Tap again to stack more containers on Moby's back! On a real VPS, 12 containers cruise at just 806 MiB RAM." }
    },
    {
      id: { title: "Kurir Sertifikat TLS", text: "Memanjat tangga es membawa gembok Let's Encrypt otomatis lewat Certbot & Caddy 2 — semua trafik wajib HTTPS!" },
      en: { title: "TLS Certificate Climber", text: "Climbing the ice ladder with automated Let's Encrypt padlocks via Certbot & Caddy 2 — HTTPS everywhere!" }
    },
    {
      id: { title: "Engineer Kabin Terminal </>", text: "Meracik Docker Compose, Nginx config, skrip Bash, dan Self-Service Jenkinsfile Generator tanpa backend." },
      en: { title: "Cabin Terminal Engineer </>", text: "Crafting Docker Compose stacks, Nginx configs, Bash scripts, and the zero-backend Jenkinsfile Generator." }
    },
    {
      id: { title: "Pemantau Grafana 42% RAM", text: "12 container (3 app, 3 DB, Redis, Prometheus, Grafana) jalan tenang cuma pakai 806 MiB / 1.9 GiB RAM!" },
      en: { title: "Grafana Watcher (42% RAM)", text: "12 containers (3 apps, 3 DBs, Redis, Prometheus, Grafana) cruising at just 806 MiB / 1.9 GiB RAM!" }
    },
    {
      id: { title: "Hi! Salam dari Kutub", text: "Selamat datang di stasiun ekspedisi cloud Fawwaz! Scroll ke bawah untuk mainkan Crew Pass & Dek Navigasi." },
      en: { title: "Hi! Greetings from the Arctic", text: "Welcome to Fawwaz's Arctic cloud station! Scroll down to explore the Crew Pass & Bridge Deck." }
    },
    {
      id: { title: "Kapten Kemudi Kubernetes (7-Spoke Helm)", text: "Memutar kemudi kapal Kubernetes! Terus mendalami orkestrasi container di atas fondasi kuat Docker, UFW, & Fail2ban." },
      en: { title: "Kubernetes Helm Captain (7-Spoke Wheel)", text: "Spinning the 7-spoke Kubernetes ship's wheel! Expanding container orchestration atop strong Docker, UFW & Fail2ban foundations." }
    },
    {
      id: { title: "Tidur Tenang di Bawah Mercusuar 07:00", text: "Pipeline n8n 26 node otomatis mengunggah video ke YouTube Shorts, IG Reels, & TikTok tiap 07:00 WIB." },
      en: { title: "Sleeping Easy under the 07:00 Beacon", text: "The 26-node n8n pipeline auto-publishes to YouTube Shorts, IG Reels, and TikTok daily at 07:00 WIB." }
    },
    {
      id: { title: "Meluncur Cepat Saat Deploy", text: "Dengan Jenkins Shared Library + Gitleaks + Trivy + Docker Buildx, proses CI/CD jadi meluncur mulus!" },
      en: { title: "Fast Glacier Deploy Sled", text: "With Jenkins Shared Library + Gitleaks + Trivy + Docker Buildx, CI/CD glides cleanly!" }
    },
    {
      id: { title: "Navigator Isolasi Jaringan", text: "5 jaringan Docker internal: true memastikan PostgreSQL, MySQL, & MongoDB tidak tersentuh dari laut luar." },
      en: { title: "Network Isolation Navigator", text: "5 internal: true Docker networks keep PostgreSQL, MySQL, and MongoDB unreachable from public edges." }
    },
    {
      id: { title: "Serah-Terima Container di Bongkahan Es", text: "Dari kode web sampai produksi — lengkap dengan uji drill DROP & restore gzip di 3 database!" },
      en: { title: "Ice-Floe Container Handover", text: "From web code to production — verified with full DROP & gzip restore drills across all 3 databases!" }
    }
  ];

  const INFRA_TOOLS = [
    {
      name: "Linux",
      bg: "#FFFBEB",
      descId: "Administrasi server, UFW, Fail2ban, SSH hardening",
      descEn: "Server admin, UFW, Fail2ban, SSH hardening",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="17" rx="9" ry="11.5" fill="#1E293B"/><ellipse cx="16" cy="19.5" rx="6" ry="8" fill="#FFFFFF"/><circle cx="13" cy="10.5" r="2.2" fill="#FFF"/><circle cx="13.2" cy="10.5" r="1.1" fill="#0F172A"/><circle cx="19" cy="10.5" r="2.2" fill="#FFF"/><circle cx="18.8" cy="10.5" r="1.1" fill="#0F172A"/><path d="M12.5 13.5 Q16 16.5 19.5 13.5 Q16 12 12.5 13.5 Z" fill="#F59E0B"/><ellipse cx="11.5" cy="28" rx="4" ry="2.2" fill="#F59E0B"/><ellipse cx="20.5" cy="28" rx="4" ry="2.2" fill="#F59E0B"/></svg>`
    },
    {
      name: "Docker",
      bg: "#EFF6FF",
      descId: "Containerization, Compose, isolasi jaringan internal",
      descEn: "Containerization, Compose, internal network isolation",
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><g fill="#2496ED"><rect x="7" y="12" width="3.6" height="3.2" rx=".5"/><rect x="11.4" y="12" width="3.6" height="3.2" rx=".5"/><rect x="15.8" y="12" width="3.6" height="3.2" rx=".5"/><rect x="11.4" y="8" width="3.6" height="3.2" rx=".5"/><rect x="15.8" y="8" width="3.6" height="3.2" rx=".5"/><rect x="15.8" y="4" width="3.6" height="3.2" rx=".5"/><path d="M27.8 15.2c-.8-.6-2.4-.8-3.6-.5-.2-1.4-1-2.5-2-3.2l-.4-.3-.3.4c-.7 1.1-.9 2.7-.2 3.9-.5.3-1.4.7-2.6.7H4.2c-.3 1.8.1 4.2 1.5 6 1.5 2 3.8 3 6.8 3 6.5 0 11.3-3 13.5-8.4.9 0 2.8 0 3.7-1.9l.1-.2-.4-.3z"/></g><circle cx="10" cy="19.5" r="1" fill="#FFF"/></svg>`
    },
    {
      name: "Kubernetes",
      bg: "#EEF2FF",
      descId: "Orkestrasi container, pod, deployment & service (proyek menyusul)",
      descEn: "Container orchestration, pods, deployments & services (projects coming soon)",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,2 27.5,7.5 30,20 22,29.5 10,29.5 2,20 4.5,7.5" fill="#326CE5"/><circle cx="16" cy="16.2" r="5.2" fill="none" stroke="#FFF" stroke-width="2"/><circle cx="16" cy="16.2" r="1.8" fill="#FFF"/><g stroke="#FFF" stroke-width="1.9" stroke-linecap="round"><line x1="16" y1="6.8" x2="16" y2="11"/><line x1="23.4" y1="10.4" x2="20" y2="13"/><line x1="25.2" y1="18.3" x2="21.1" y2="17.4"/><line x1="20.1" y1="24.6" x2="18.3" y2="20.9"/><line x1="11.9" y1="24.6" x2="13.7" y2="20.9"/><line x1="6.8" y1="18.3" x2="10.9" y2="17.4"/><line x1="8.6" y1="10.4" x2="12" y2="13"/></g></svg>`
    },
    {
      name: "Nginx",
      bg: "#ECFDF5",
      descId: "Reverse proxy TLSv1.3, default-deny 444, HTTP/2",
      descEn: "Reverse proxy TLSv1.3, default-deny 444, HTTP/2",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#009639"/><path d="M11.5 21.5V10.5l9 11V10.5" fill="none" stroke="#FFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: "Caddy 2",
      bg: "#F0F9FF",
      descId: "Auto-HTTPS Let's Encrypt & rute /media/* read-only",
      descEn: "Auto-HTTPS Let's Encrypt & read-only /media/* route",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13.5" fill="#1F88C0"/><rect x="10" y="14.5" width="12" height="9.5" rx="2.2" fill="#FFF"/><path d="M12.5 14.5V11.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#FFF" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="19.2" r="1.4" fill="#1F88C0"/></svg>`
    },
    {
      name: "AWS",
      bg: "#FFF7ED",
      descId: "AWS Certified Cloud Practitioner (2026–2029) · rencana lab EKS & IaC",
      descEn: "AWS Certified Cloud Practitioner (2026–2029) · EKS & IaC labs next",
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><text x="16" y="16.5" text-anchor="middle" font-family="Archivo, sans-serif" font-size="10.5" font-weight="900" fill="#232F3E">aws</text><path d="M6.5 20.5 Q16 26.5 25.5 20.5" fill="none" stroke="#FF9900" stroke-width="2.5" stroke-linecap="round"/><path d="M22.5 19.6 L26.2 20.3 L24.6 23.6" fill="none" stroke="#FF9900" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: "Grafana",
      bg: "#FFF5F0",
      descId: "Dashboard observabilitas RAM, CPU, & container",
      descEn: "Observability dashboards for RAM, CPU & containers",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="#F46800" stroke-width="3" stroke-dasharray="6 2.5"/><path d="M16 9a7 7 0 1 0 7 7c0-2.8-2.2-5-5-5a3 3 0 0 0-3 3c0 1.4 1.1 2.5 2.5 2.5" fill="none" stroke="#F46800" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      name: "Prometheus",
      bg: "#FEF2F2",
      descId: "Scraping metrik Node Exporter & cAdvisor",
      descEn: "Metrics scraping via Node Exporter & cAdvisor",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#E6522C"/><path d="M16 6.5c2 3.2 4.5 4.8 4.5 8.5a4.5 4.5 0 0 1-9 0c0-2.5 1.3-4.2 2.4-6 .3 1.5 1 2.3 1.7 2.5-.2-1.8.1-3.4.4-5z" fill="#FFF"/><rect x="10.5" y="21.5" width="11" height="2.2" rx="1" fill="#FFF"/><rect x="12.5" y="24.8" width="7" height="2" rx="1" fill="#FFF"/></svg>`
    },
    {
      name: "n8n",
      bg: "#FDF2F8",
      descId: "Otomatisasi workflow 26 node lintas platform API",
      descEn: "26-node cross-platform API workflow automation",
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="#EA4B71" stroke-width="2.4" stroke-linecap="round"><path d="M9.5 16h5m2.5 0 4.5-4.5M17 16l4.5 4.5"/><circle cx="7" cy="16" r="2.8" fill="#FFF"/><circle cx="15.5" cy="16" r="2.8" fill="#FFF"/><circle cx="24" cy="10.5" r="2.8" fill="#FFF"/><circle cx="24" cy="21.5" r="2.8" fill="#FFF"/></g></svg>`
    },
    {
      name: "Jenkins",
      bg: "#FEF2F2",
      descId: "CI/CD pipeline & Self-Service Jenkinsfile Generator",
      descEn: "CI/CD pipelines & Self-Service Jenkinsfile Generator",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#D24939"/><circle cx="16" cy="13.5" r="5.5" fill="#FDE68A"/><path d="M10.5 23.5c1-3.5 10-3.5 11 0" fill="#1E293B"/><polygon points="16,20.5 12.5,18.8 12.5,22.2" fill="#EF4444"/><polygon points="16,20.5 19.5,18.8 19.5,22.2" fill="#EF4444"/><circle cx="14.2" cy="12.8" r="1" fill="#1E293B"/><circle cx="17.8" cy="12.8" r="1" fill="#1E293B"/></svg>`
    },
    {
      name: "Argo CD",
      bg: "#FFF4ED",
      badge: "NEXT",
      descId: "GitOps Continuous Delivery untuk Kubernetes (target belajar & praktik EKS)",
      descEn: "GitOps Continuous Delivery for Kubernetes (upcoming EKS learning track)",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12.5" fill="#EF7B4D"/><circle cx="16" cy="14" r="6" fill="#FFF"/><circle cx="14" cy="13.5" r="1.4" fill="#1E293B"/><circle cx="18" cy="13.5" r="1.4" fill="#1E293B"/><path d="M10 21c1.5-2 3-2 4 0m4 0c1-2 2.5-2 4 0m-8 1.5c1.2 1.2 2.8 1.2 4 0" fill="none" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      name: "Flux CD",
      bg: "#EEF2FF",
      badge: "NEXT",
      descId: "GitOps reconciliation untuk cluster Kubernetes (target belajar berikutnya)",
      descEn: "GitOps reconciliation for Kubernetes clusters (upcoming learning track)",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#5468FF"/><path d="M10.5 19.5c0-4.2 3.2-7.5 7.2-7.5 1.8 0 3.3.7 4.3 1.8M21.5 12.5c0 4.2-3.2 7.5-7.2 7.5-1.8 0-3.3-.7-4.3-1.8" fill="none" stroke="#FFF" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="16" r="2.2" fill="#FFF"/></svg>`
    }
  ];

  const WEB_AI_TOOLS = [
    {
      name: "JavaScript",
      bg: "#F7DF1E",
      descId: "Frontend interaktif, tooling & web apps",
      descEn: "Interactive frontends, tooling & web apps",
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="#F7DF1E"/><text x="27" y="27" text-anchor="end" font-family="Archivo, sans-serif" font-size="14.5" font-weight="900" fill="#1E1E1E">JS</text></svg>`
    },
    {
      name: "Python",
      bg: "#F0F6FF",
      descId: "Skrip otomasi & administrasi cloud",
      descEn: "Automation scripts & cloud administration",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path d="M15.8 4C11.3 4 11.6 6 11.6 6v2.8h4.5v.9H9.5S6 9.3 6 14.3s3 4.8 3 4.8h1.8v-2.4s-.1-3 3-3h4.8s2.8.1 2.8-2.7V6.6S21.8 4 15.8 4zm-2.3 1.8a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" fill="#3776AB"/><path d="M16.2 28c4.5 0 4.2-2 4.2-2v-2.8h-4.5v-.9h6.6s3.5.4 3.5-4.6-3-4.8-3-4.8h-1.8v2.4s.1 3-3 3h-4.8s-2.8-.1-2.8 2.7v4.4S10.2 28 16.2 28zm2.3-1.8a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" fill="#FFD43B"/></svg>`
    },
    {
      name: "Bash",
      bg: "#1E252B",
      descId: "Backup-restore DB, cron cleanup & hardening",
      descEn: "DB backup-restore, cron cleanup & hardening",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,2.5 27.5,9.2 27.5,22.8 16,29.5 4.5,22.8 4.5,9.2" fill="#293138" stroke="#4EAA25" stroke-width="1.6"/><path d="M10.5 13l4 3.2-4 3.2" fill="none" stroke="#FFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><line x1="16.5" y1="20" x2="22" y2="20" stroke="#4EAA25" stroke-width="2.6" stroke-linecap="round"/></svg>`
    },
    {
      name: "Vercel",
      bg: "#111827",
      descId: "Deploy web & aplikasi frontend cepat",
      descEn: "Fast frontend & web app deployments",
      svg: `<svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,6 28,26 4,26" fill="#FFFFFF"/></svg>`
    },
    {
      name: "Claude",
      bg: "#FFF3EB",
      descId: "Riset arsitektur, dokumentasi & coding",
      descEn: "Architecture research, docs & coding",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><g stroke="#D97757" stroke-width="2.6" stroke-linecap="round"><line x1="16" y1="5" x2="16" y2="27"/><line x1="5" y1="16" x2="27" y2="16"/><line x1="8.2" y1="8.2" x2="23.8" y2="23.8"/><line x1="23.8" y1="8.2" x2="8.2" y2="23.8"/></g><circle cx="16" cy="16" r="3" fill="#D97757"/></svg>`
    },
    {
      name: "Antigravity",
      bg: "#F0F7FF",
      descId: "Membangun web & automasi bersama agen AI",
      descEn: "Building web & automation with AI agents",
      svg: `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="agyG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4285F4"/><stop offset="50%" stop-color="#34A853"/><stop offset="100%" stop-color="#FBBC05"/></linearGradient></defs><path d="M16 5 L26.5 26 H21.2 L16 14.8 L10.8 26 H5.5 Z" fill="url(#agyG)"/><path d="M11.5 21.5 Q16 18.2 20.5 21.5" fill="none" stroke="#EA4335" stroke-width="2.4" stroke-linecap="round"/></svg>`
    }
  ];

  const SKILL_PILLS = [
    { id: "Linux Hardening", warm: false },
    { id: "Docker Compose", warm: true },
    { id: "Kubernetes", warm: true },
    { id: "Reverse Proxy TLS", warm: false },
    { id: "Network Isolation", warm: true },
    { id: "Microservices", warm: true },
    { id: "GitOps (Argo/Flux)", warm: false },
    { id: "Observability", warm: false },
    { id: "n8n Automation", warm: true },
    { id: "CI/CD Jenkins", warm: false },
    { id: "DB Backup & DR", warm: false },
    { id: "Web Development", warm: false }
  ];

  const EN_COMMITS = {
    "n8n-post-content": {
      message:
        "26-node n8n pipeline behind Caddy 2 auto-HTTPS publishing bilingual short-form videos daily at 07:00 WIB to YouTube Shorts, Instagram Reels, and TikTok.",
      role: "Designed Docker Compose architecture, Caddy 2 reverse proxy, 26-node n8n flow, OAuth2 token rotation, and temp cleanup cron.",
      problem:
        "Manual uploads across 3 platforms risked duplicates. Meta rejects Google Drive links, TikTok requires a verified HTTPS domain with 24h token rotation, and n8n restricts local file access.",
      solution:
        "Deployed n8n behind Caddy 2 (auto Let's Encrypt + read-only /media/* without directory listing). Split YT_Status, IG_Status, and TT_Status columns in Google Sheets for idempotent retries.",
      result:
        "Runs daily at 07:00 WIB with zero duplicates on retries. Verified live across YouTube Shorts, Instagram Reels, and TikTok API v2 Inbox/Draft."
    },
    "reverse-proxy-simulation": {
      message:
        "Unified 12 containers (Laravel, Node.js, Go, 3 databases, Redis, Prometheus, Grafana) on a 2 GiB RAM VPS with 5 isolated internal networks and automated TLS.",
      role: "Designed Docker network topology, VPS hardening (UFW, Fail2ban, SSH keys), Nginx + Certbot TLS, DB backup-restore drills, and observability dashboards.",
      problem:
        "Running 3 web apps, 3 DB engines, Redis, and monitoring on a 2 vCPU / 2 GiB RAM VPS risks OOM kills, exposed DB ports, and SSH brute-force attacks.",
      solution:
        "Built default-deny Nginx (301 to HTTPS TLSv1.2/1.3, HTTP 444 for unknown hosts) behind UFW (22, 80, 443) and Fail2ban. Isolated DBs across 5 internal: true networks with memory tuning.",
      result:
        "All 12 containers run steadily at 806 MiB / 1.9 GiB RAM (~42%) and ~6.3% avg CPU. SSH brute-force gets auto-banned and all 3 DB DROP & restore drills passed."
    },
    "jenkinsfile-generator": {
      message:
        "Client-side 4-step wizard generating Jenkinsfile, Dockerfile, and gitleaks.toml templates aligned with Jenkins Shared Library standards.",
      role: "Designed wizard flow, implemented Groovy/Jenkinsfile generator in HTML/CSS/JS, and shipped to Vercel.",
      problem:
        "Hand-writing DevSecOps Jenkinsfiles and Docker configs for Laravel, Node.js, and Go projects is error-prone and slows CI/CD setup.",
      solution:
        "Created a zero-dependency browser wizard with MVP-to-Enterprise presets, Gitleaks, Trivy, Hadolint, Docker Buildx toggles, and one-click export.",
      result: "Accelerates standardized CI/CD scaffolding via one-click copy/download, live on Vercel."
    },
    "infak-management-system": {
      message:
        "Web application for recording and summarizing infak cash flows to support transparent operations at Masjid and Madrasah Assajjad.",
      role: "Built transaction forms, validation, balance calculations, and web-based report summaries.",
      problem: "Manual cash logging complicated routine reconciliation and transparent reporting.",
      solution: "Designed a structured web app with income entry, categorization, and readable reports.",
      result: "Streamlined bookkeeping and operational reporting for Masjid and Madrasah Assajjad."
    }
  };

  let state = {
    lang: document.documentElement.getAttribute("lang") === "en" ? "en" : "id",
    foundMascots: new Set(),
    whaleLevel: 0,
    helmDeg: 0,
    bubbleTimer: null,
    toastTimer: null,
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
  function locCommit(c) {
    if (state.lang !== "en" || !EN_COMMITS[c.id]) return c;
    return { ...c, ...EN_COMMITS[c.id] };
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  /* --- Apply i18n --- */
  function applyI18n() {
    document.documentElement.setAttribute("lang", state.lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      const val = I18N[state.lang][k];
      if (!val) return;
      if (val.includes("\n") || val.includes("<")) {
        el.innerHTML = val.replace(/\n/g, "<br>");
      } else {
        el.textContent = val;
      }
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (I18N[state.lang][k]) el.innerHTML = I18N[state.lang][k];
    });
    const lb = document.getElementById("lang-switch");
    if (lb) lb.textContent = state.lang === "id" ? "EN" : "ID";
    const mlb = document.getElementById("mobile-lang-switch");
    if (mlb) mlb.textContent = state.lang === "id" ? "Switch to English (EN)" : "Ubah ke Bahasa Indonesia (ID)";
  }

  /* --- Render Profile Timeline, Tools, Skills & All-Works Grid --- */
  function renderProfileLists() {
    const expWrap = document.getElementById("profile-exp-list");
    if (expWrap) {
      const exps = DATA.commits.filter((c) => c.branch === "experience");
      expWrap.innerHTML = exps.map((e) => {
        const isEn = state.lang === "en";
        const title = isEn && e.id === "teknisi-internship" ? "Computer & Printer Technician (Internship)" : e.title;
        const date = isEn && e.date ? e.date.replace("Sekarang", "Present") : e.date;
        return `
          <div class="tl-item">
            <div class="tl-title">${esc(title)}</div>
            ${e.roleTitle ? `<div class="tl-sub">${esc(e.roleTitle)}</div>` : ""}
            <div class="tl-date">${esc(date || "")}</div>
          </div>`;
      }).join("");
    }

    const certWrap = document.getElementById("profile-cert-list");
    if (certWrap) {
      const cert = DATA.commits.find((c) => c.branch === "certificate");
      if (cert) {
        certWrap.innerHTML = `
          <div class="tl-item">
            <a class="tl-title" href="${esc(cert.certificatePdf)}" target="_blank" rel="noopener noreferrer">${esc(cert.title)} →</a>
            <div class="tl-sub">Amazon Web Services (AWS)</div>
            <div class="tl-date">${state.lang === "en" ? "Aug 2026 – Aug 2029" : "Agu 2026 – Agu 2029"}</div>
          </div>`;
      }
    }

    const infraGrid = document.getElementById("infra-tools-grid");
    if (infraGrid) {
      infraGrid.innerHTML = INFRA_TOOLS.map((tool) => `
        <button type="button" class="tool-tile" data-tool-tip="${esc(state.lang === "en" ? tool.descEn : tool.descId)}" title="${esc(state.lang === "en" ? tool.descEn : tool.descId)}">
          <span class="tool-box" style="background:${tool.bg}">${tool.svg}${tool.badge ? `<span class="tool-badge">${esc(tool.badge)}</span>` : ""}</span>
          <span class="tool-name">${esc(tool.name)}</span>
        </button>`).join("");
    }

    const webGrid = document.getElementById("web-tools-grid");
    if (webGrid) {
      webGrid.innerHTML = WEB_AI_TOOLS.map((tool) => `
        <button type="button" class="tool-tile" data-tool-tip="${esc(state.lang === "en" ? tool.descEn : tool.descId)}" title="${esc(state.lang === "en" ? tool.descEn : tool.descId)}">
          <span class="tool-box" style="background:${tool.bg}">${tool.svg}</span>
          <span class="tool-name">${esc(tool.name)}</span>
        </button>`).join("");
    }

    const chips = document.getElementById("skill-chips");
    if (chips) {
      chips.innerHTML = SKILL_PILLS.map((s) =>
        `<span class="skill-chip ${s.warm ? "skill-chip--warm" : ""}">${esc(s.id)}</span>`
      ).join("");
    }
  }

  function renderAllWorks() {
    const grid = document.getElementById("all-works-grid");
    if (!grid) return;
    const projects = DATA.commits.filter((c) => c.branch === "project");
    grid.innerHTML = projects.map((raw) => {
      const c = locCommit(raw);
      const shot = c.screenshots && c.screenshots[0];
      const media = shot
        ? `<div class="work-card-media"><picture><source srcset="${esc(shot.webp)}" type="image/webp"><img src="${esc(shot.fallback)}" alt="${esc(shot.alt)}" loading="lazy"></picture></div>`
        : `<div class="work-card-media" style="display:grid;place-items:center;padding:20px;background:linear-gradient(145deg,#3A2B24,#1F1612);color:#F7EFE4;text-align:center;">
             <div><span style="font-family:var(--font-mono);font-size:.72rem;color:#F2B249;">${c.links.demo ? "LIVE ON VERCEL" : "WEB APPLICATION"}</span><div style="font-family:var(--font-display);font-size:1.3rem;font-weight:900;margin-top:6px;">${esc(c.title)}</div></div>
           </div>`;
      return `
        <article class="work-card">
          ${media}
          <div class="work-card-body">
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.message)}</p>
            <div class="work-card-actions">
              ${c.links.caseStudy ? `<a class="wc-btn" href="${esc(c.links.caseStudy)}">${esc(t("openCase"))}</a>` : ""}
              ${c.links.demo ? `<a class="wc-btn" href="${esc(c.links.demo)}" target="_blank" rel="noopener noreferrer">${esc(t("openDemo"))}</a>` : ""}
              <button type="button" class="wc-link" data-open-project="${esc(c.id)}">${esc(t("openDetail"))}</button>
              ${c.links.github ? `<a class="wc-link" href="${esc(c.links.github)}" target="_blank" rel="noopener noreferrer">${esc(t("openGithub"))}</a>` : ""}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  /* --- 10 Interactive Hero Penguins + Growing Cloud-Flower --- */
  function triggerMascot(idx, el) {
    const story = MASCOT_STORIES[idx];
    if (!story) return;

    // Clean bounce animation on inner .mascot-body (never overrides outer translate!)
    el.classList.remove("is-bouncing");
    void el.getBoundingClientRect();
    el.classList.add("is-bouncing", "is-found");
    clearTimeout(el._bounceTimer);
    el._bounceTimer = setTimeout(() => el.classList.remove("is-bouncing"), 520);

    // Special easter egg #0: Docker Whale stacks extra containers & spouts higher!
    if (idx === 0) {
      state.whaleLevel = (state.whaleLevel + 1) % 4;
      document.querySelectorAll(".whale-extra").forEach((box) => {
        const lvl = Number(box.dataset.level || 1);
        box.classList.toggle("is-shown", lvl <= state.whaleLevel);
      });
      const spout = document.getElementById("whale-spout");
      if (spout) {
        const sc = (1 + state.whaleLevel * 0.14).toFixed(2);
        spout.style.transform = `scale(${sc})`;
      }
    }

    // Special easter egg #5: Captain Penguin spins the 7-spoke Kubernetes ship's wheel!
    if (idx === 5) {
      state.helmDeg += 102.8;
      const helm = document.getElementById("k8s-helm");
      if (helm) {
        helm.classList.remove("anim-helm");
        helm.style.transform = `rotate(${state.helmDeg}deg)`;
      }
    }

    const wasAll = state.foundMascots.size === 10;
    state.foundMascots.add(idx);
    const counter = document.getElementById("mascot-counter");
    if (counter) {
      counter.textContent = `${state.foundMascots.size}/10`;
      counter.classList.toggle("is-complete", state.foundMascots.size === 10);
    }
    if (!wasAll && state.foundMascots.size === 10) {
      toast(t("allFound"));
    }

    const copy = state.lang === "en" ? story.en : story.id;
    const bubble = document.getElementById("mascot-bubble");
    document.getElementById("mb-num").textContent = `ARCTIC CREW #${idx + 1} / 10`;
    document.getElementById("mb-title").textContent = copy.title;
    document.getElementById("mb-text").textContent = copy.text;
    bubble.hidden = false;
    clearTimeout(state.bubbleTimer);
    state.bubbleTimer = setTimeout(() => { bubble.hidden = true; }, 5200);
  }

  /* --- Draggable & Spring-Physics Flippable Photo ID Card --- */
  function initDraggableIdCard() {
    const card = document.getElementById("id-card");
    if (!card) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phys = {
      x: 0, y: 0, vx: 0, vy: 0,
      angle: -2.2, va: 0,
      dragging: false, moved: false,
      sx: 0, sy: 0, gx: 0, gy: 0,
      flipped: false
    };

    card.addEventListener("pointerdown", (e) => {
      phys.dragging = true;
      phys.moved = false;
      phys.sx = e.clientX;
      phys.sy = e.clientY;
      phys.gx = phys.x;
      phys.gy = phys.y;
      card.setPointerCapture(e.pointerId);
      card.classList.add("is-dragging");
    });

    card.addEventListener("pointermove", (e) => {
      if (!phys.dragging) return;
      const dx = e.clientX - phys.sx;
      const dy = e.clientY - phys.sy;
      if (Math.hypot(dx, dy) > 6) phys.moved = true;
      const nx = Math.max(-140, Math.min(140, phys.gx + dx));
      const ny = Math.max(-90, Math.min(90, phys.gy + dy));
      phys.vx = (nx - phys.x) * 0.6;
      phys.vy = (ny - phys.y) * 0.6;
      phys.x = nx;
      phys.y = ny;
      phys.angle = Math.max(-22, Math.min(22, -2.2 + phys.x * 0.08 + phys.vx * 0.45));
    });

    function release(e) {
      if (!phys.dragging) return;
      phys.dragging = false;
      card.classList.remove("is-dragging");
      if (!phys.moved) {
        phys.flipped = !phys.flipped;
        card.classList.toggle("is-flipped", phys.flipped);
        card.setAttribute("aria-pressed", String(phys.flipped));
      }
      try { card.releasePointerCapture(e.pointerId); } catch (err) {}
    }

    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        phys.flipped = !phys.flipped;
        card.classList.toggle("is-flipped", phys.flipped);
        card.setAttribute("aria-pressed", String(phys.flipped));
      }
    });

    function step() {
      if (!phys.dragging) {
        phys.vx = (phys.vx - phys.x * 0.1) * 0.84;
        phys.vy = (phys.vy - phys.y * 0.1) * 0.84;
        phys.x += phys.vx;
        phys.y += phys.vy;
        const targetA = -2.2 + phys.vx * 0.4;
        phys.va = (phys.va + (targetA - phys.angle) * 0.14) * 0.82;
        phys.angle += phys.va;
      }
      card.style.setProperty("--dx", `${phys.x.toFixed(2)}px`);
      card.style.setProperty("--dy", `${phys.y.toFixed(2)}px`);
      card.style.setProperty("--da", `${phys.angle.toFixed(2)}deg`);
      if (!reduced) requestAnimationFrame(step);
    }
    step();
  }

  /* --- Showcase Modal & Special Desk Object Modals --- */
  function openProjectModal(id) {
    const raw = byId(id);
    if (!raw) return;
    const c = locCommit(raw);
    state.lastFocus = document.activeElement;
    document.getElementById("modal-kicker").textContent = (c.skills || []).slice(0, 4).join(" · ");
    document.getElementById("modal-title").textContent = c.title;
    const shots = c.screenshots || [];
    const arts = (c.links && c.links.articles) || [];
    document.getElementById("modal-body").innerHTML = `
      ${c.role ? `<div class="m-block"><h4>${esc(t("role"))}</h4><p>${esc(c.role)}</p></div>` : ""}
      ${c.problem ? `<div class="m-block"><h4>${esc(t("problem"))}</h4><p>${esc(c.problem)}</p></div>` : ""}
      ${c.solution ? `<div class="m-block"><h4>${esc(t("solution"))}</h4><p>${esc(c.solution)}</p></div>` : ""}
      ${c.result ? `<div class="m-block"><h4>${esc(t("result"))}</h4><p>${esc(c.result)}</p></div>` : ""}
      ${shots.length ? `<div class="m-block"><h4>${esc(t("gallery"))}</h4><div class="m-gallery">${shots.map((s, i) => `
        <button type="button" class="m-shot" data-open-lightbox="${esc(id)}" data-lightbox-idx="${i}" aria-label="${esc(s.alt)}">
          <picture><source srcset="${esc(s.webp)}" type="image/webp"><img src="${esc(s.fallback)}" alt="${esc(s.alt)}" loading="lazy"></picture>
        </button>`).join("")}</div></div>` : ""}
      ${arts.length ? `<div class="m-block"><h4>${esc(t("articles"))}</h4><div style="display:flex;flex-direction:column;gap:6px;">${arts.map((a) =>
        `<a class="wc-link" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.label)} ↗</a>`
      ).join("")}</div></div>` : ""}
      <div class="m-actions">
        ${c.links.caseStudy ? `<a class="wc-btn" href="${esc(c.links.caseStudy)}">${esc(t("openCase"))}</a>` : ""}
        ${c.links.demo ? `<a class="wc-btn" href="${esc(c.links.demo)}" target="_blank" rel="noopener noreferrer">${esc(t("openDemo"))}</a>` : ""}
        ${c.links.github ? `<a class="wc-link" href="${esc(c.links.github)}" target="_blank" rel="noopener noreferrer">${esc(t("openGithub"))}</a>` : `<span style="font-size:.82rem;color:var(--espresso-soft);">${esc(t("repoPending"))}</span>`}
      </div>`;
    document.getElementById("project-modal").hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function openAwsModal() {
    const cert = DATA.commits.find((c) => c.branch === "certificate");
    if (!cert) return;
    state.lastFocus = document.activeElement;
    document.getElementById("modal-kicker").textContent = "AMAZON WEB SERVICES · 2026 – 2029";
    document.getElementById("modal-title").textContent = cert.title;
    document.getElementById("modal-body").innerHTML = `
      <div class="m-block">
        <h4>Validation ID</h4>
        <p><code style="font-family:var(--font-mono);background:#F0E7DA;padding:6px 10px;border-radius:8px;display:inline-block;font-weight:700;">${esc(cert.validationId)}</code></p>
      </div>
      <div class="m-block">
        <h4>${state.lang === "en" ? "Summary" : "Ringkasan"}</h4>
        <p>${esc(cert.summary)}</p>
      </div>
      <div class="m-actions">
        <a class="wc-btn" href="${esc(cert.certificatePdf)}" target="_blank" rel="noopener noreferrer">${state.lang === "en" ? "View Certificate PDF ↗" : "Lihat Sertifikat PDF ↗"}</a>
        <a class="wc-link" href="${esc(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer">${state.lang === "en" ? "Verify on AWS ↗" : "Verifikasi di AWS ↗"}</a>
        <button type="button" class="wc-link" data-copy-aws="${esc(cert.validationId)}">${state.lang === "en" ? "Copy Validation ID" : "Salin Validation ID"}</button>
      </div>`;
    document.getElementById("project-modal").hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function openArticlesModal() {
    const vps = byId("reverse-proxy-simulation");
    if (!vps) return;
    state.lastFocus = document.activeElement;
    document.getElementById("modal-kicker").textContent = "VPS LAB · LINKEDIN TECHNICAL SERIES";
    document.getElementById("modal-title").textContent =
      state.lang === "en" ? "Lab Proofs & 3 LinkedIn Articles" : "Bukti Lab & 3 Artikel Teknis LinkedIn";
    const arts = (vps.links && vps.links.articles) || [];
    const shots = vps.screenshots || [];
    document.getElementById("modal-body").innerHTML = `
      <div class="m-block">
        <h4>${esc(t("articles"))}</h4>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${arts.map((a) => `<a class="wc-btn" style="align-self:flex-start;" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.label)} ↗</a>`).join("")}
        </div>
      </div>
      <div class="m-block">
        <h4>${esc(t("gallery"))}</h4>
        <div class="m-gallery">
          ${shots.map((s, i) => `
            <button type="button" class="m-shot" data-open-lightbox="reverse-proxy-simulation" data-lightbox-idx="${i}" aria-label="${esc(s.alt)}">
              <picture><source srcset="${esc(s.webp)}" type="image/webp"><img src="${esc(s.fallback)}" alt="${esc(s.alt)}" loading="lazy"></picture>
            </button>`).join("")}
        </div>
      </div>
      <div class="m-actions">
        <a class="wc-btn" href="vps-lab.html">${esc(t("openCase"))}</a>
        <a class="wc-link" href="n8n-pipeline.html">n8n 26-Node Case Study →</a>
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

  /* --- Lightbox --- */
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
    img.src = s.fallback;
    img.alt = s.alt;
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

  /* --- Scroll Spy for Floating Pill Nav --- */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-links a[data-section]"));
    const sections = links.map((a) => ({ a, el: document.getElementById(a.dataset.section) })).filter((x) => x.el);
    function update() {
      const y = window.scrollY + 180;
      let active = null;
      sections.forEach((s) => { if (s.el.offsetTop <= y) active = s; });
      sections.forEach((s) => s.a.classList.toggle("is-active", s === active));
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function renderAll() {
    applyI18n();
    renderProfileLists();
    renderAllWorks();
  }

  /* --- Global Event Delegation --- */
  document.addEventListener("click", (e) => {
    const mascot = e.target.closest("[data-mascot]");
    if (mascot) {
      triggerMascot(Number(mascot.dataset.mascot), mascot);
      return;
    }

    if (e.target.closest("#lang-switch") || e.target.closest("#mobile-lang-switch")) {
      state.lang = state.lang === "id" ? "en" : "id";
      try { localStorage.setItem("fawwaz-lang", state.lang); } catch (err) {}
      renderAll();
      return;
    }

    if (e.target.closest("#nav-burger")) {
      document.getElementById("mobile-menu").hidden = false;
      document.getElementById("nav-burger").setAttribute("aria-expanded", "true");
      return;
    }
    if (e.target.closest("[data-close-menu]")) {
      document.getElementById("mobile-menu").hidden = true;
      document.getElementById("nav-burger").setAttribute("aria-expanded", "false");
      return;
    }

    const tip = e.target.closest("[data-tool-tip]");
    if (tip) { toast(tip.dataset.toolTip); return; }

    const proj = e.target.closest("[data-open-project]");
    if (proj) { openProjectModal(proj.dataset.openProject); return; }

    const deskAct = e.target.closest("[data-desk-action]");
    if (deskAct) {
      const act = deskAct.dataset.deskAction;
      if (act === "aws") openAwsModal();
      else if (act === "articles") openArticlesModal();
      else if (act === "contact") document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const deskPeng = e.target.closest("#desk-penguin");
    if (deskPeng) {
      deskPeng.classList.remove("is-bouncing");
      void deskPeng.offsetWidth;
      deskPeng.classList.add("is-bouncing");
      toast(t("deskPenguinMsg"));
      return;
    }

    const allToggle = e.target.closest("#all-works-toggle");
    if (allToggle) {
      const drawer = document.getElementById("all-works-drawer");
      const open = drawer.hidden;
      drawer.hidden = !open;
      allToggle.setAttribute("aria-expanded", String(open));
      if (open) drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (e.target.closest("#modal-close") || e.target.closest('[data-close-modal="project"]')) {
      closeModal(); return;
    }

    const lbOpen = e.target.closest("[data-open-lightbox]");
    if (lbOpen) { openLightbox(lbOpen.dataset.openLightbox, Number(lbOpen.dataset.lightboxIdx || 0)); return; }
    if (e.target.closest("#lightbox-close") || e.target.closest('[data-close-modal="lightbox"]')) { closeLightbox(); return; }
    if (e.target.closest("#lightbox-prev")) { stepLightbox(-1); return; }
    if (e.target.closest("#lightbox-next")) { stepLightbox(1); return; }

    const copyAws = e.target.closest("[data-copy-aws]");
    if (copyAws) {
      navigator.clipboard?.writeText(copyAws.dataset.copyAws).then(() => toast(t("copiedId")));
      return;
    }
    if (e.target.closest("#copy-url-btn")) {
      const url = window.location.protocol.startsWith("http") && !window.location.hostname.includes("127.0.0.1")
        ? window.location.href
        : "https://fawwazfara.github.io/portfolio-fawwaz/";
      navigator.clipboard?.writeText(url).then(() => toast(t("copiedUrl")));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("lightbox").hidden) return closeLightbox();
      if (!document.getElementById("project-modal").hidden) return closeModal();
      if (!document.getElementById("mobile-menu").hidden) {
        document.getElementById("mobile-menu").hidden = true;
      }
    }
    const m = e.target.closest && e.target.closest("[data-mascot]");
    if (m && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      triggerMascot(Number(m.dataset.mascot), m);
    }
    if (!document.getElementById("lightbox").hidden) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  renderAll();
  initDraggableIdCard();
  initScrollSpy();
})();

