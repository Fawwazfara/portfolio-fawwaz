document.addEventListener("DOMContentLoaded", () => {
    // =========================================================================
    // DATA PROYEK — Ubah atau tambah objek di array PROJECTS ini
    // =========================================================================
    const PROJECTS = [
        {
            id: "jenkinsfile-generator",
            status: "live",
            isPlaceholder: false,
            tags: ["DevOps", "CI/CD", "Web"],
            techStack: ["Jenkins", "Docker", "JavaScript", "HTML5", "CSS3", "Vercel"],
            repoUrl: "https://github.com/Fawwazfara/jenkinsFile-generator",
            demoUrl: "https://jenkinsfile-generator.vercel.app/",
            title: {
                id: "Self-Service Jenkinsfile Generator",
                en: "Self-Service Jenkinsfile Generator"
            },
            summary: {
                id: "Aplikasi web zero-dependency dengan wizard 4 langkah untuk menghasilkan Jenkinsfile berbasis Jenkins Shared Library (Laravel, Node.js, Go).",
                en: "Zero-dependency 4-step wizard web app that generates Jenkinsfiles for Jenkins Shared Libraries across Laravel, Node.js, and Go stacks."
            },
            problem: {
                id: "Menulis Jenkinsfile secara manual untuk proyek multi-stack (Laravel, Node.js, Go) dengan standar keamanan DevSecOps dan konfigurasi Docker rawan kesalahan sintaks serta memperlambat setup CI/CD tim.",
                en: "Manually authoring Jenkinsfiles for multi-stack projects (Laravel, Node.js, Go) with DevSecOps security gates and Docker configs is error-prone and slows down CI/CD onboarding."
            },
            solution: {
                id: "Membangun wizard interaktif 4 langkah tanpa backend (HTML/CSS/JS murni) dengan preset skala MVP hingga Enterprise, dukungan Gitleaks, Trivy CVE scan, Hadolint, Docker Buildx, serta live output Jenkinsfile, Dockerfile, dan gitleaks.toml.",
                en: "Built a backend-free 4-step interactive wizard (vanilla HTML/CSS/JS) featuring MVP-to-Enterprise presets, Gitleaks, Trivy CVE scanning, Hadolint, Docker Buildx options, and live Jenkinsfile, Dockerfile, and gitleaks.toml generation."
            },
            impact: {
                id: "Mempercepat pembuatan pipeline Jenkins berstandar DevSecOps melalui pratinjau stage flow real-time dan ekspor sekali klik (Copy/Download), sudah live di Vercel.",
                en: "Speeds up DevSecOps-ready Jenkins pipeline creation with real-time stage flow previews and one-click Copy/Download export, deployed live on Vercel."
            },
            architecture: {
                nodes: [
                    {
                        label: "Stack & Scale",
                        sub: "Laravel / Node / Go",
                        tooltip: {
                            id: "Memilih stack bahasa serta skala pipeline (MVP, Standard, atau Enterprise).",
                            en: "Selects target language stack and pipeline tier (MVP, Standard, or Enterprise)."
                        }
                    },
                    {
                        label: "Config Wizard",
                        sub: "4-Step UI",
                        tooltip: {
                            id: "Konfigurasi test, Gitleaks, dependency audit, Trivy scan, Docker registry, dan notifikasi.",
                            en: "Configures tests, Gitleaks, dependency audit, Trivy scan, Docker registry, and notifications."
                        }
                    },
                    {
                        label: "Groovy Engine",
                        sub: "jenkinsGenerator.js",
                        tooltip: {
                            id: "Mengompilasi state UI menjadi Jenkinsfile (Ringkas/Modular), Dockerfile, dan gitleaks.toml.",
                            en: "Compiles UI state into Jenkinsfile (Compact/Modular), Dockerfile, and gitleaks.toml."
                        }
                    },
                    {
                        label: "Jenkins CI/CD",
                        sub: "Shared Lib + Vercel",
                        tooltip: {
                            id: "Output siap pakai di Jenkins Shared Library; aplikasi generator di-host di Vercel.",
                            en: "Ready-to-use output for Jenkins Shared Library; generator web app hosted on Vercel."
                        }
                    }
                ]
            }
        },
        {
            id: "reverse-proxy-simulation",
            status: "completed",
            isPlaceholder: false,
            tags: ["Cloud", "DevOps", "Monitoring", "Web"],
            techStack: [
                "Nginx",
                "Docker Compose",
                "Certbot TLS",
                "UFW & Fail2ban",
                "PostgreSQL",
                "MySQL",
                "MongoDB",
                "Redis",
                "Prometheus",
                "Grafana"
            ],
            repoUrl: "https://github.com/Fawwazfara/reverse-proxy-simulation",
            demoUrl: "",
            caseStudyUrl: "vps-lab.html",
            featured: true,
            title: {
                id: "VPS Multi-App Reverse Proxy, Hardening & Observability",
                en: "VPS Multi-App Reverse Proxy, Hardening & Observability"
            },
            summary: {
                id: "Arsitektur 12 container (Laravel, Node.js, Go, 3 DB + Redis, Prometheus, Grafana, cAdvisor) berjalan stabil di VPS 2 vCPU / 2 GB RAM dengan isolasi network dan TLS otomatis.",
                en: "12-container orchestration (Laravel, Node.js, Go, 3 DBs + Redis, Prometheus, Grafana, cAdvisor) running stably on a 2 vCPU / 2 GB RAM VPS with network isolation and automated TLS."
            },
            metrics: [
                {
                    value: "12 Containers",
                    label: { id: "2 vCPU · 2 GiB VPS", en: "2 vCPU · 2 GiB VPS" }
                },
                {
                    value: "806 MiB (42%)",
                    label: { id: "RAM Terpakai (free -h)", en: "RAM Used (free -h)" }
                },
                {
                    value: "5 Networks",
                    label: { id: "Isolasi internal: true", en: "internal: true Isolation" }
                },
                {
                    value: "3 DB + Redis",
                    label: { id: "Backup & Restore Teruji", en: "Backup & Restore Proven" }
                }
            ],
            problem: {
                id: "Menyatukan 3 runtime web (Laravel, Node.js, Go), 3 engine database (MySQL, MongoDB, PostgreSQL), Redis cache, dan full monitoring stack di satu VPS terbatas 2 vCPU / 2 GB RAM sangat rentan kehabisan memori (OOM), kebocoran akses database ke jaringan publik, serangan brute-force SSH, serta kendala cAdvisor tidak terbaca di runtime containerd.",
                en: "Running 3 distinct app runtimes (Laravel, Node.js, Go), 3 database engines (MySQL, MongoDB, PostgreSQL), Redis cache, and a full monitoring stack on a tight 2 vCPU / 2 GB RAM VPS risks OOM crashes, exposed database ports, SSH brute-force attacks, and cAdvisor failing to read metrics under modern containerd."
            },
            solution: {
                id: "Membangun gerbang Nginx Reverse Proxy default-deny (HTTP 301 redirect ke HTTPS TLSv1.2/1.3 Certbot, tolak IP/host asing kode 444 & ssl_reject_handshake) dengan firewall UFW (port 22, 80, 443) + Fail2ban + SSH key auth. Seluruh database dan exporter diisolasi ke 5 Docker network internal: true, dibatasi mem_limit + tuning engine (InnoDB 128M, WiredTiger 0.25GB, Redis LRU 64MB, scrape 30s), diuji drill backup/restore tiap DB, dan cAdvisor diarahkan ke socket containerd namespace moby.",
                en: "Architected a default-deny Nginx Reverse Proxy edge (HTTP 301 redirect to Certbot TLSv1.2/1.3, rejecting unknown IP/hosts via 444 & ssl_reject_handshake) behind UFW (22, 80, 443), Fail2ban, and SSH key-only auth. Isolated databases and exporters into 5 internal: true Docker networks, enforced mem_limit + engine caps (InnoDB 128M, WiredTiger 0.25GB, Redis LRU 64MB, 30s scrape), verified drop-and-restore drills on every DB, and pointed cAdvisor to the containerd moby namespace socket."
            },
            impact: {
                id: "Seluruh 12 container berjalan bersamaan dengan penggunaan RAM hanya 806 MiB / 1.9 GiB (~42%, tersisa 1.1 GiB), CPU idle ~6.3%, uptime 3.4 minggu, IP penyerang SSH otomatis terbanned Fail2ban, isolasi network terbukti memblokir akses lintas service, cache hit/miss Redis terukur, dan seluruh backup DB berhasil dipulihkan tanpa kehilangan data.",
                en: "All 12 containers run simultaneously using only 806 MiB / 1.9 GiB RAM (~42%, 1.1 GiB available), ~6.3% CPU busy across 3.4 weeks uptime; SSH attackers are auto-banned by Fail2ban, cross-network DB resolution is strictly blocked, Redis hit/miss caching works with graceful fallback, and all DB restore drills passed cleanly."
            },
            articles: [
                {
                    part: "Part 1",
                    title: {
                        id: "Nginx Reverse Proxy, Certbot TLS & Host Hardening",
                        en: "Nginx Reverse Proxy, Certbot TLS & Host Hardening"
                    },
                    url: "https://lnkd.in/p/eHPPtraw"
                },
                {
                    part: "Part 2",
                    title: {
                        id: "Isolasi DB, Redis Caching & Uji Backup-Restore",
                        en: "DB Isolation, Redis Caching & Backup-Restore Drills"
                    },
                    url: "https://lnkd.in/p/eRaKpfvY"
                },
                {
                    part: "Part 3",
                    title: {
                        id: "Prometheus, Grafana, cAdvisor & Optimasi VPS 2GB",
                        en: "Prometheus, Grafana, cAdvisor & 2GB VPS Tuning"
                    },
                    url: "https://lnkd.in/p/gwu56-pT"
                }
            ],
            architecture: {
                layout: "topology",
                width: 780,
                height: 368,
                zones: [
                    {
                        x: 14,
                        y: 12,
                        w: 752,
                        h: 96,
                        label: {
                            id: "EDGE & HOST HARDENING (PUBLIC PORTS: 22, 80, 443 ONLY)",
                            en: "EDGE & HOST HARDENING (PUBLIC PORTS: 22, 80, 443 ONLY)"
                        }
                    },
                    {
                        x: 14,
                        y: 124,
                        w: 752,
                        h: 100,
                        label: {
                            id: "APPLICATION & VISUALIZATION LAYER (*-proxy BRIDGES)",
                            en: "APPLICATION & VISUALIZATION LAYER (*-proxy BRIDGES)"
                        }
                    },
                    {
                        x: 14,
                        y: 240,
                        w: 752,
                        h: 116,
                        isolated: true,
                        label: {
                            id: "ISOLATED BACKEND & OBSERVABILITY TIER (internal: true — NO PUBLIC ACCESS)",
                            en: "ISOLATED BACKEND & OBSERVABILITY TIER (internal: true — NO PUBLIC ACCESS)"
                        }
                    }
                ],
                edges: [
                    { from: "edge-fw", to: "nginx" },
                    { from: "certbot", to: "nginx" },
                    { from: "nginx", to: "app-laravel" },
                    { from: "nginx", to: "app-node" },
                    { from: "nginx", to: "app-go" },
                    { from: "nginx", to: "grafana" },
                    { from: "app-laravel", to: "mysql" },
                    { from: "app-node", to: "mongo-redis" },
                    { from: "app-go", to: "postgres" },
                    { from: "prom-stack", to: "grafana" }
                ],
                nodes: [
                    {
                        id: "edge-fw",
                        x: 34,
                        y: 38,
                        w: 196,
                        h: 56,
                        label: "UFW + Fail2ban",
                        sub: "22 / 80 / 443 · SSH Key",
                        tooltip: {
                            id: "Firewall host memblokir seluruh port selain 22/80/443; Fail2ban mem-ban IP brute-force SSH lewat systemd journal.",
                            en: "Host firewall denies all incoming ports except 22/80/443 while Fail2ban bans SSH brute-force IPs via systemd journal."
                        }
                    },
                    {
                        id: "nginx",
                        x: 282,
                        y: 38,
                        w: 220,
                        h: 56,
                        label: "Nginx Reverse Proxy",
                        sub: "TLS 1.3 · 301 · 444 Drop (64m)",
                        tooltip: {
                            id: "Gerbang tunggal HTTP/2 & TLSv1.3: redirect HTTP 301, tolak IP langsung (444 / ssl_reject_handshake), proxy ke 4 subdomain.",
                            en: "Single HTTP/2 & TLSv1.3 gateway: 301 HTTP redirect, drops unknown hosts (444 / ssl_reject_handshake), routes 4 subdomains."
                        }
                    },
                    {
                        id: "certbot",
                        x: 554,
                        y: 38,
                        w: 192,
                        h: 56,
                        label: "Certbot Let's Encrypt",
                        sub: "Webroot Renew · tools profile",
                        tooltip: {
                            id: "Container Certbot ephemeral menerbitkan & memperpanjang sertifikat multi-domain wac-apps via volume bersama /var/www/certbot.",
                            en: "Ephemeral Certbot container issues and renews multi-domain wac-apps TLS certificates via shared webroot volume."
                        }
                    },
                    {
                        id: "app-laravel",
                        x: 34,
                        y: 152,
                        w: 162,
                        h: 56,
                        label: "app-laravel",
                        sub: "PHP 8 · :8001 (256m)",
                        tooltip: {
                            id: "Layanan Laravel production di jaringan laravel-proxy & laravel-db dengan graceful database fallback dan batas memori 256m.",
                            en: "Laravel service on laravel-proxy & laravel-db networks with graceful DB fallback and 256m memory cap."
                        }
                    },
                    {
                        id: "app-node",
                        x: 214,
                        y: 152,
                        w: 162,
                        h: 56,
                        label: "app-node",
                        sub: "Express · :8002 (192m)",
                        tooltip: {
                            id: "Layanan Node.js dengan init: true untuk SIGTERM rapi, terhubung ke MongoDB (node-db) & Redis LRU (node-cache).",
                            en: "Node.js service with init: true for clean SIGTERM handling, bridged to MongoDB (node-db) and Redis LRU (node-cache)."
                        }
                    },
                    {
                        id: "app-go",
                        x: 394,
                        y: 152,
                        w: 162,
                        h: 56,
                        label: "app-go",
                        sub: "net/http · :8003 (64m)",
                        tooltip: {
                            id: "Binary Go ultra-ringan (4.9 MiB aktual, limit 64m) melayani /api/health & /api/items dengan backing PostgreSQL 16.",
                            en: "Ultra-light Go binary (4.9 MiB live, 64m limit) serving /api/health & /api/items backed by PostgreSQL 16."
                        }
                    },
                    {
                        id: "grafana",
                        x: 574,
                        y: 152,
                        w: 172,
                        h: 56,
                        label: "Grafana OSS",
                        sub: "Auth HTTPS · WS (192m)",
                        tooltip: {
                            id: "Dashboard monitoring HTTPS di grafana.wac.web.id dengan signup dimatikan & dukungan WebSocket Grafana Live lewat Nginx.",
                            en: "HTTPS Grafana dashboard at grafana.wac.web.id with signup disabled and Nginx WebSocket upgrade support."
                        }
                    },
                    {
                        id: "mysql",
                        x: 34,
                        y: 268,
                        w: 162,
                        h: 64,
                        label: "MySQL 8.0",
                        sub: "InnoDB 128M (512m) [laravel-db]",
                        tooltip: {
                            id: "Di jaringan internal laravel-db: performance-schema=OFF, max-connections=30, diuji backup mysqldump & drop-table restore.",
                            en: "On internal laravel-db: performance-schema=OFF, max-connections=30, verified with mysqldump & drop-table restore drills."
                        }
                    },
                    {
                        id: "mongo-redis",
                        x: 214,
                        y: 268,
                        w: 162,
                        h: 64,
                        label: "MongoDB 7 + Redis 7",
                        sub: "WT 0.25G · LRU 64m [internal]",
                        tooltip: {
                            id: "MongoDB (wiredTigerCacheSizeGB 0.25, mongorestore tested) + Redis 7 requirepass & AOF persistence di node-cache internal.",
                            en: "MongoDB (0.25 GB WiredTiger cap, mongorestore verified) paired with auth-enabled Redis 7 LRU (64MB) on internal node-cache."
                        }
                    },
                    {
                        id: "postgres",
                        x: 394,
                        y: 268,
                        w: 162,
                        h: 64,
                        label: "PostgreSQL 16",
                        sub: "Alpine · pg_isready (256m)",
                        tooltip: {
                            id: "Terkunci di network internal go-db: hanya app-go yang dapat me-resolve & mengakses port 5432, teruji backup/restore SQL gzip.",
                            en: "Locked inside internal go-db network: only app-go resolves port 5432, verified via gzipped SQL dump and restore."
                        }
                    },
                    {
                        id: "prom-stack",
                        x: 574,
                        y: 268,
                        w: 172,
                        h: 64,
                        label: "Prometheus + Exporters",
                        sub: "Node Exp + cAdvisor (30s)",
                        tooltip: {
                            id: "Prometheus (scrape 30s, retensi 7d) mengumpulkan metrik host (Node Exporter 32m) dan container (cAdvisor via socket containerd moby).",
                            en: "Prometheus (30s scrape, 7d retention) collecting host metrics (Node Exporter 32m) and container metrics (cAdvisor via containerd moby)."
                        }
                    }
                ]
            }
        },
        {
            id: "n8n-post-content",
            status: "live",
            isPlaceholder: false,
            tags: ["Cloud", "DevOps", "Web"],
            techStack: [
                "n8n",
                "Docker Compose",
                "Caddy 2 (TLS)",
                "YouTube Data API",
                "Meta Graph API",
                "TikTok API v2",
                "Google Drive & Sheets",
                "OAuth2"
            ],
            repoUrl: "https://github.com/Fawwazfara/n8n-post-content",
            demoUrl: "",
            caseStudyUrl: "n8n-pipeline.html",
            featured: true,
            featuredBadge: {
                id: "FEATURED AUTOMATION",
                en: "FEATURED AUTOMATION"
            },
            caseStudyBtn: {
                id: "Buka Studi Kasus & 6 Bukti Live (Tab Baru)",
                en: "Open Case Study & 6 Live Proofs (New Tab)"
            },
            proofsDir: "images/n8n-post-content",
            heroProofIdx: 1,
            title: {
                id: "Multi-Platform Short-Video Auto-Upload Pipeline (n8n)",
                en: "Multi-Platform Short-Video Auto-Upload Pipeline (n8n)"
            },
            summary: {
                id: "Pipeline otomatisasi self-hosted (26 node n8n + Caddy auto-HTTPS + Docker) untuk menjadwalkan dan meng-upload video vertikal bilingual ke YouTube Shorts, Instagram Reels, dan TikTok dari satu antrean Google Sheets.",
                en: "Self-hosted automation pipeline (26-node n8n workflow + Caddy auto-HTTPS + Docker) that schedules and publishes bilingual vertical videos to YouTube Shorts, Instagram Reels, and TikTok from a single Google Sheets queue."
            },
            metrics: [
                {
                    value: "26 Nodes",
                    label: { id: "Workflow n8n Live", en: "Live n8n Workflow" }
                },
                {
                    value: "3 Platforms",
                    label: { id: "YT · IG · TikTok", en: "YT · IG · TikTok" }
                },
                {
                    value: "07:00 WIB",
                    label: { id: "Jadwal Harian", en: "Daily Schedule" }
                },
                {
                    value: "0 Secrets",
                    label: { id: "OAuth2 Auto-Rotate", en: "OAuth2 Auto-Rotate" }
                }
            ],
            highlights: [
                {
                    title: {
                        id: "Automated TLS & Static Media Edge (Caddy 2)",
                        en: "Automated TLS & Static Media Edge (Caddy 2)"
                    },
                    desc: {
                        id: "Reverse proxy Let's Encrypt HTTPS otomatis, WebSocket untuk editor n8n, serta rute statis read-only /media/* tanpa directory listing agar Meta & TikTok bisa menarik file .mp4 langsung.",
                        en: "Automated Let's Encrypt HTTPS reverse proxy, WebSockets for the n8n editor, and a read-only /media/* static route without directory listing so Meta & TikTok pull .mp4 files directly."
                    }
                },
                {
                    title: {
                        id: "Per-Platform Idempotent Queue",
                        en: "Per-Platform Idempotent Queue"
                    },
                    desc: {
                        id: "Tab queue Google Sheets memisahkan YT_Status, IG_Status, dan TT_Status (PENDING → UPLOADED / DONE). Saat retry, platform yang sudah sukses otomatis dilewati.",
                        en: "Google Sheets queue tab isolates YT_Status, IG_Status, and TT_Status (PENDING → UPLOADED / DONE). Retries automatically skip already-uploaded platforms."
                    }
                },
                {
                    title: {
                        id: "Zero Hardcoded Secrets & OAuth2 Rotation",
                        en: "Zero Hardcoded Secrets & OAuth2 Rotation"
                    },
                    desc: {
                        id: "Token disimpan di tab privat tokens (di luar /media/). Cabang TikTok otomatis memperbarui access_token 24 jam via refresh_token 1 tahun lalu menyimpannya kembali ke Sheet.",
                        en: "Tokens live in a private tokens tab (outside /media/). The TikTok branch automatically rotates its 24-hour access_token via a 1-year refresh_token and persists it back to the Sheet."
                    }
                },
                {
                    title: {
                        id: "Defense-in-Depth Disk Cleanup",
                        en: "Defense-in-Depth Disk Cleanup"
                    },
                    desc: {
                        id: "N8N_RESTRICT_FILE_ACCESS_TO=/files membatasi akses disk n8n, ditambah cronjob host untuk menghapus file media sementara > 2 jam tanpa shell exec di container (file verifikasi .txt TikTok tetap utuh).",
                        en: "N8N_RESTRICT_FILE_ACCESS_TO=/files restricts n8n disk scope, paired with a host cronjob pruning temp media older than 2 hours without container shell exec (preserving the TikTok verification .txt)."
                    }
                }
            ],
            proofs: [
                {
                    id: "01-workflow-published",
                    w: 1315, h: 670,
                    tag: "N8N · WORKFLOW PUBLISHED",
                    caption: {
                        id: "Canvas workflow n8n Published dengan jadwal Daily 07:00 WIB dan 3 cabang platform (YT, IG, TikTok).",
                        en: "Published n8n workflow canvas with Daily 07:00 WIB trigger and 3 platform branches (YT, IG, TikTok)."
                    }
                },
                {
                    id: "02-workflow-execution-green",
                    w: 1315, h: 670,
                    tag: "EXECUTION · ALL GREEN",
                    caption: {
                        id: "Bukti eksekusi live hijau semua: cabang YT otomatis di-skip (false) karena sudah ter-upload, sementara IG & TikTok berjalan sukses.",
                        en: "Live all-green execution proof: idempotent YT skip (false, already uploaded) while IG & TikTok complete cleanly."
                    }
                },
                {
                    id: "03-tiktok-domain-verified",
                    w: 1366, h: 768,
                    tag: "TIKTOK · DOMAIN VERIFIED",
                    caption: {
                        id: "Verifikasi kepemilikan URL prefix Caddy /media/ di portal TikTok for Developers (Verified).",
                        en: "TikTok for Developers URL prefix ownership verification for Caddy /media/ (Verified)."
                    }
                },
                {
                    id: "04-tiktok-api-ok",
                    w: 1366, h: 768,
                    tag: "TIKTOK API V2 · CODE OK",
                    caption: {
                        id: "Respons sukses TikTok API v2 Inbox/Draft (code: ok, publish_id diterima via PULL_FROM_URL).",
                        en: "Successful TikTok API v2 Inbox/Draft response (code: ok, publish_id returned via PULL_FROM_URL)."
                    }
                },
                {
                    id: "05-instagram-reel-live",
                    w: 1315, h: 670,
                    tag: "INSTAGRAM · REEL LIVE",
                    caption: {
                        id: "Bukti Instagram Reel (EP02) tayang live otomatis lewat Meta Graph API (real_path12, \"2 minutes ago\").",
                        en: "Live Instagram Reel proof (EP02) published automatically via Meta Graph API (real_path12, \"2 minutes ago\")."
                    }
                },
                {
                    id: "06-youtube-studio-proof",
                    w: 1366, h: 768,
                    tag: "YOUTUBE STUDIO · UPLOADED",
                    caption: {
                        id: "Bukti video ter-upload otomatis ke YouTube Studio (26 Des 2026 Diupload) & pertumbuhan views channel (1.089 views).",
                        en: "YouTube Studio proof showing automated upload (26 Des 2026 Diupload) alongside channel growth (1.089 views)."
                    }
                }
            ],
            problem: {
                id: "Upload manual video pendek lintas 3 platform (YouTube Shorts, Instagram Reels, TikTok) dengan dua bahasa berbeda menyita waktu, rawan dobel upload, dan menghadapi kendala teknis berbeda di tiap API: Meta menolak link Google Drive, TikTok memerlukan domain HTTPS terverifikasi serta access token berumur 24 jam, dan pembatasan akses file lokal pada n8n v2.",
                en: "Manually publishing bilingual short-form videos across 3 platforms (YouTube Shorts, Instagram Reels, TikTok) is repetitive, error-prone, and faces strict API constraints: Meta rejects Google Drive redirects, TikTok requires a verified HTTPS domain and rotates 24-hour tokens, and n8n v2 restricts local disk writes by default."
            },
            solution: {
                id: "Men-deploy n8n di VPS Linux menggunakan Docker Compose di balik Caddy 2 (Let's Encrypt TLS otomatis + WebSocket + rute statis read-only /media/* tanpa directory listing). Merancang workflow 26 node dengan antrean idempotent per platform (YT_Status, IG_Status, TT_Status), auto-refresh token TikTok ke tab privat Google Sheets, pembatasan N8N_RESTRICT_FILE_ACCESS_TO=/files, serta cron cleanup host untuk file sementara tanpa mengaktifkan shell exec di dalam container.",
                en: "Deployed n8n on a Linux VPS with Docker Compose behind Caddy 2 (automated Let's Encrypt TLS, WebSockets, and a read-only /media/* static route with no directory listing). Engineered a 26-node workflow with per-platform idempotent states (YT_Status, IG_Status, TT_Status), automated TikTok OAuth2 token rotation persisted to a restricted Google Sheet tab, N8N_RESTRICT_FILE_ACCESS_TO=/files scoping, and a host-side cron cleanup job without enabling container shell execution."
            },
            impact: {
                id: "Berjalan terjadwal setiap hari (07:00 WIB) tanpa upload ganda meski salah satu platform gagal; sudah teruji live meng-upload ke YouTube Shorts, Instagram Reels (System User Token permanen), dan TikTok Inbox/Draft API v2 dengan zero hardcoded secrets.",
                en: "Runs on a daily schedule (07:00 WIB) with zero duplicate uploads even when a single platform retries; verified live across YouTube Shorts, Instagram Reels (never-expiring System User token), and TikTok Inbox/Draft API v2 with zero hardcoded secrets."
            },
            architecture: {
                nodes: [
                    {
                        label: "Drive & Sheets",
                        sub: "Queue + Tokens",
                        tooltip: {
                            id: "Satu Google Sheet (tab queue & tokens privat) dan folder Google Drive menjadi sumber kebenaran jadwal, metadata bilingual, dan status per platform.",
                            en: "A single Google Sheet (queue + restricted tokens tabs) and Google Drive folder serve as the source of truth for scheduling, bilingual metadata, and per-platform state."
                        }
                    },
                    {
                        label: "n8n Engine",
                        sub: "26-Node Workflow",
                        tooltip: {
                            id: "Pick Next Pending memilih 1 episode dengan status PENDING, membagi cabang paralel ke YT, IG, dan TikTok, serta melakukan auto-refresh token TikTok.",
                            en: "Pick Next Pending selects one episode with PENDING status, fans out across YT, IG, and TikTok branches, and automatically refreshes TikTok tokens."
                        }
                    },
                    {
                        label: "Caddy 2 Edge",
                        sub: "Auto-HTTPS /media",
                        tooltip: {
                            id: "Menerbitkan SSL Let's Encrypt otomatis, mem-proxy editor n8n (WebSocket), dan menyajikan file video sementara secara read-only di /media/* (terverifikasi TikTok).",
                            en: "Automates Let's Encrypt TLS, proxies the n8n editor with WebSockets, and serves temporary videos read-only over /media/* (verified for TikTok PULL_FROM_URL)."
                        }
                    },
                    {
                        label: "3 Platform APIs",
                        sub: "YT · IG · TikTok",
                        tooltip: {
                            id: "Upload biner ke YouTube Data API v3, Reels container/publish via Meta Graph API v21.0, dan Inbox/Draft PULL_FROM_URL ke TikTok API v2.",
                            en: "Binary upload to YouTube Data API v3, Reels container/publish via Meta Graph API v21.0, and Inbox/Draft PULL_FROM_URL to TikTok API v2."
                        }
                    }
                ]
            }
        },
        {
            id: "infak-management-system",
            status: "completed",
            isPlaceholder: false,
            tags: ["Web"],
            techStack: ["HTML5", "CSS3", "JavaScript", "Web App"],
            // TODO: Ganti "#" dengan URL repository GitHub dan live demo proyek Infak Management System jika sudah dipublikasikan
            repoUrl: "#TODO-repo-infak",
            demoUrl: "#TODO-demo-infak",
            title: {
                id: "Infak Management System",
                en: "Infak Management System"
            },
            summary: {
                id: "Aplikasi web pencatatan dan manajemen infak untuk transparansi operasional Masjid/Madrasah Assajjad.",
                en: "Web application for recording and managing infak donations to support financial transparency at Masjid/Madrasah Assajjad."
            },
            problem: {
                id: "Pencatatan kas dan laporan infak manual menyulitkan rekapitulasi rutin serta keterbukaan informasi kepada jamaah dan pengurus Masjid/Madrasah Assajjad.",
                en: "Manual donation logging and reporting made routine summaries and financial transparency difficult for Masjid/Madrasah Assajjad administrators and community members."
            },
            solution: {
                id: "Membangun antarmuka web terstruktur untuk mencatat pemasukan, pengelolaan kategori infak, serta penyajian laporan operasional yang mudah diakses.",
                en: "Built a structured web interface for recording incoming donations, managing infak entries, and presenting accessible operational financial summaries."
            },
            impact: {
                id: "Mendukung kerapian pencatatan administrasi dan transparansi laporan dana operasional Masjid/Madrasah Assajjad.",
                en: "Supports structured administrative recordkeeping and transparent operational fund reporting for Masjid/Madrasah Assajjad."
            },
            architecture: {
                nodes: [
                    {
                        label: "Pengurus / User",
                        sub: "Browser",
                        tooltip: {
                            id: "Pengurus masjid mengakses aplikasi pencatatan melalui browser.",
                            en: "Administrators access the recording web app via browser."
                        }
                    },
                    {
                        label: "Web UI",
                        sub: "HTML / CSS / JS",
                        tooltip: {
                            id: "Antarmuka form input & tabel laporan keuangan yang responsif.",
                            en: "Responsive UI for donation entry forms and financial tables."
                        }
                    },
                    {
                        label: "App Logic",
                        sub: "Validation & State",
                        tooltip: {
                            id: "Validasi transaksi infak, perhitungan saldo, dan filter laporan.",
                            en: "Transaction validation, balance calculation, and report filtering."
                        }
                    },
                    {
                        label: "Data & Report",
                        sub: "Operational Log",
                        tooltip: {
                            id: "Penyimpanan catatan transaksi dan ringkasan transparansi dana.",
                            en: "Structured donation log storage and transparency summaries."
                        }
                    }
                ]
            }
        },
        {
            id: "cicd-github-actions-docker",
            status: "in-progress",
            isPlaceholder: true,
            hidden: true,
            tags: ["DevOps", "CI/CD", "Cloud"],
            techStack: ["GitHub Actions", "Docker", "Reverse Proxy", "Linux"],
            // TODO: Ganti judul, ringkasan, arsitektur, repoUrl, dan demoUrl dengan proyek CI/CD asli Anda
            repoUrl: "#TODO-repo-cicd",
            demoUrl: "#TODO-demo-cicd",
            title: {
                id: "[TODO] CI/CD Pipeline dengan GitHub Actions + Docker",
                en: "[TODO] CI/CD Pipeline with GitHub Actions + Docker"
            },
            summary: {
                id: "TODO: Contoh pipeline otomatis dari push kode, build image Docker, hingga deployment di balik Reverse Proxy.",
                en: "TODO: Sample automated pipeline from code push and Docker image build to deployment behind a Reverse Proxy."
            },
            problem: {
                id: "TODO: Jelaskan masalah deployment manual (misalnya proses rilis berulang yang rawan human error dan downtime).",
                en: "TODO: Describe the manual deployment problem (e.g., error-prone manual releases and inconsistent environments)."
            },
            solution: {
                id: "TODO: Jelaskan alur pipeline otomatis (trigger push ke GitHub, test & build image Docker, lalu deploy ke server Linux di balik Reverse Proxy).",
                en: "TODO: Describe your automated workflow (GitHub push triggers test & Docker image build, then deploys to a Linux server behind a Reverse Proxy)."
            },
            impact: {
                id: "TODO: Isi hasil nyata setelah proyek selesai (misalnya waktu deploy lebih konsisten dan rollback lebih mudah).",
                en: "TODO: Fill in measurable results once completed (e.g., consistent repeatable deployments and faster rollbacks)."
            },
            architecture: {
                nodes: [
                    {
                        label: "Developer",
                        sub: "Git Push",
                        tooltip: {
                            id: "Perubahan kode dikirim ke branch utama repository.",
                            en: "Code changes pushed to the main repository branch."
                        }
                    },
                    {
                        label: "GitHub Actions",
                        sub: "CI/CD Runner",
                        tooltip: {
                            id: "Menjalankan lint, test, dan build Docker image secara otomatis.",
                            en: "Runs automated checks and builds the Docker container image."
                        }
                    },
                    {
                        label: "Docker Registry",
                        sub: "Container Image",
                        tooltip: {
                            id: "Menyimpan image versi terbaru hasil build CI.",
                            en: "Stores versioned container images built by CI."
                        }
                    },
                    {
                        label: "Linux Server",
                        sub: "Reverse Proxy + App",
                        tooltip: {
                            id: "Reverse Proxy mengarahkan trafik ke container aplikasi terbaru.",
                            en: "Reverse Proxy routes incoming traffic to the updated app container."
                        }
                    }
                ]
            }
        },
        {
            id: "monitoring-prometheus-grafana",
            status: "in-progress",
            isPlaceholder: true,
            hidden: true,
            tags: ["DevOps", "Monitoring", "Cloud", "IaC"],
            techStack: ["Prometheus", "Grafana", "Redis", "Docker", "Terraform"],
            // TODO: Ganti judul, ringkasan, arsitektur, repoUrl, dan demoUrl dengan proyek Monitoring asli Anda
            repoUrl: "#TODO-repo-monitoring",
            demoUrl: "#TODO-demo-monitoring",
            title: {
                id: "[TODO] Monitoring Stack Prometheus + Grafana",
                en: "[TODO] Prometheus + Grafana Monitoring Stack"
            },
            summary: {
                id: "TODO: Contoh observability stack untuk memantau metrik server, container, dan cache Redis lewat dashboard Grafana.",
                en: "TODO: Sample observability stack monitoring server, container, and Redis cache metrics via Grafana dashboards."
            },
            problem: {
                id: "TODO: Jelaskan kendala kurangnya visibilitas metrik CPU, memori, atau latensi cache sebelum ada monitoring terpusat.",
                en: "TODO: Describe the lack of visibility into CPU, memory, and cache latency before centralized monitoring."
            },
            solution: {
                id: "TODO: Jelaskan setup scraping metrik dengan Prometheus, visualisasi panel Grafana, serta provisioning stack berbasis container/IaC.",
                en: "TODO: Describe Prometheus metric scraping, Grafana dashboard visualization, and container/IaC-based stack provisioning."
            },
            impact: {
                id: "TODO: Isi dampak nyata setelah diuji (misalnya deteksi lonjakan resource dan cache hit ratio lebih cepat).",
                en: "TODO: Fill in real impact after testing (e.g., faster detection of resource spikes and cache hit ratio tracking)."
            },
            architecture: {
                nodes: [
                    {
                        label: "App & Redis",
                        sub: "Target Service",
                        tooltip: {
                            id: "Layanan aplikasi dan cache Redis menghasilkan metrik operasional.",
                            en: "Application services and Redis cache emit runtime metrics."
                        }
                    },
                    {
                        label: "Exporters",
                        sub: "/metrics Endpoint",
                        tooltip: {
                            id: "Exporter mengekspos metrik sistem, container, dan Redis untuk di-scrape.",
                            en: "Exporters expose host, container, and Redis metrics for scraping."
                        }
                    },
                    {
                        label: "Prometheus",
                        sub: "TSDB & Scrape",
                        tooltip: {
                            id: "Menarik dan menyimpan metrik time-series secara berkala.",
                            en: "Periodically scrapes and stores time-series metrics."
                        }
                    },
                    {
                        label: "Grafana",
                        sub: "Dashboards",
                        tooltip: {
                            id: "Visualisasi kesehatan sistem, resource, dan performa layanan.",
                            en: "Visualizes system health, resource usage, and service performance."
                        }
                    }
                ]
            }
        }
    ];

    const getVisibleProjects = () => PROJECTS.filter((p) => !p.hidden);

    // =========================================================================
    // KAMUS i18n (ID & EN)
    // =========================================================================
    const I18N = {
        id: {
            skip: "Lewati ke konten utama",
            "nav.about": "Tentang",
            "nav.stack": "Kompetensi",
            "nav.experience": "Pengalaman",
            "nav.projects": "Proyek",
            "nav.credentials": "Kredensial",
            "nav.contact": "Kontak",
            "pipelineNav.aboutAria": "Lompat ke bagian Tentang",
            "pipelineNav.stackAria": "Lompat ke bagian Kompetensi",
            "pipelineNav.experienceAria": "Lompat ke bagian Pengalaman",
            "pipelineNav.projectsAria": "Lompat ke bagian Proyek",
            "pipelineNav.credentialsAria": "Lompat ke bagian Kredensial",
            "pipelineNav.contactAria": "Lompat ke bagian Kontak",
            "status.available": "Available for work",
            "hero.badge": "DevOps & Cloud Engineer · Web Dev Fluent",
            "hero.greeting": "Halo, saya",
            "hero.headline": "Membangun infrastruktur cloud yang skalabel, aman, dan otomatis — dengan pemahaman web development yang utuh.",
            "hero.desc": "Saya berfokus pada operasional Cloud & DevOps (AWS, Docker, Kubernetes, Terraform, CI/CD) sekaligus memahami alur pengembangan aplikasi web dari sisi kode hingga deployment ke produksi.",
            "hero.ctaPrimary": "Lihat Proyek",
            "hero.downloadCv": "Download CV",
            "metric.focusLabel": "Fokus Utama",
            "metric.focusVal": "Cloud & DevOps",
            "metric.bridgeLabel": "Nilai Tambah",
            "metric.bridgeVal": "Web Development",
            "metric.certLabel": "Sertifikasi",
            "portrait.status": "Siap Kolaborasi",
            "mini.certSub": "Berlaku s/d 4 Aug 2029",
            "mini.bridgeKicker": "DUAL SKILLSET",
            "mini.bridgeTitle": "Infra + Web Dev",
            "mini.bridgeSub": "Code to Production",
            "cli.label": "Masukkan perintah terminal",
            "cli.placeholder": "Ketik perintah ('help', 'projects', 'open infak', Tab autocomplete, ↑/↓ riwayat)...",
            "about.eyebrow": "ABOUT ME",
            "about.title": "Tentang Saya",
            "about.p1": "Perjalanan teknis saya berawal dari magang sebagai teknisi komputer dan printer pada 2025, menangani troubleshooting perangkat keras dan jaringan secara langsung.",
            "about.p2": "Ketertarikan pada sistem yang lebih terstruktur membawa saya mendalami cloud computing lewat program intensif AWS re/Start hingga meraih sertifikasi AWS Certified Cloud Practitioner pada 2026. Saat ini saya menargetkan karir sebagai Cloud & DevOps Engineer yang juga memahami pengembangan web, sehingga mampu menjembatani penulisan kode hingga otomasi operasional di produksi.",
            "about.statProjectsLabel": "Proyek Selesai & Live",
            "about.statProjectsNote": "Live & Selesai",
            "about.statCertLabel": "Sertifikasi Resmi",
            "about.statYearsLabel": "Tahun Belajar & Praktik",
            "about.statYearsNote": "Hardware → Cloud & DevOps",
            "stack.eyebrow": "SYSTEM CAPABILITIES",
            "stack.title": "Kompetensi DevOps & Web Development",
            "stack.subtitle": "Kombinasi engineering infrastruktur cloud, otomasi pipeline, serta pemahaman fundamental pengembangan web modern — dilengkapi level pengalaman yang jujur.",
            "topo.badge": "PIPELINE · INTERACTIVE",
            "topo.title": "Topologi Alur Infrastruktur",
            "topo.desc": "Alur pengiriman perangkat lunak dari kode hingga observability. Arahkan kursor atau fokus untuk menelusuri jalur, lalu klik node untuk memfilter proyek terkait.",
            "topo.idle": "pipeline standby · 6 nodes",
            "topo.hint": "Klik atau tekan Enter pada node untuk memfilter proyek di bawah",
            "topo.groupAria": "Diagram topologi infrastruktur interaktif",
            "topo.filterPrefix": "Filter proyek",
            "topo.cap.developer": "developer · html5, css3, javascript",
            "topo.cap.git": "git · version control, branching, pr",
            "topo.cap.cicd": "ci/cd · github actions, jenkins",
            "topo.cap.container": "container · docker, kubernetes",
            "topo.cap.cloud": "cloud · aws ec2, s3, iam, vpc",
            "topo.cap.monitoring": "monitoring · prometheus, grafana",
            "archive.label": "ARSIP PROYEK INTERAKTIF",
            "archive.groupAria": "Arsip folder proyek interaktif",
            "archive.idle": "Hover, fokus, atau tap folder untuk pratinjau proyek · klik untuk membuka detail",
            "archive.openPrefix": "Buka proyek",
            "archive.openBtn": "Buka",
            "archive.countSuffix": "proyek aktif",
            "archive.moreSuffix": "lainnya",
            "level.proven": "Dipakai di proyek",
            "level.learning": "Sedang dipelajari",
            "level.basic": "Dasar",
            "stack.learningBadge": "learning",
            "stack.c1Title": "Cloud & Infrastruktur",
            "stack.c1Desc": "Arsitektur layanan inti AWS, administrasi sistem Linux, konfigurasi jaringan, dan keamanan infrastruktur dasar.",
            "stack.c2Title": "Container & Orkestrasi",
            "stack.c2Desc": "Mengemas aplikasi agar konsisten di tiap environment dan mengelola deployment berbasis container.",
            "stack.c3Title": "CI/CD & Infrastructure as Code",
            "stack.c3Desc": "Otomatisasi build, testing, provisioning server, dan deployment pipeline agar rilis lebih cepat dan repeatable.",
            "stack.c4Title": "Scripting & Data",
            "stack.c4Desc": "Menulis skrip otomasi tugas sistem harian, integrasi CLI, version control, dan dasar relational database.",
            "stack.c5Title": "Web Development & Application Delivery",
            "stack.c5Desc": "Tidak hanya mengelola server dan pipeline — saya juga membangun antarmuka web modern dan memahami bagaimana aplikasi front-end maupun back-end berinteraksi dengan infrastruktur produksi.",
            "stack.c6Title": "Monitoring & Observability",
            "stack.c6Desc": "Pengumpulan metrik sistem dan aplikasi secara real-time serta visualisasi dashboard untuk memantau performa dan kesehatan layanan.",
            "stack.c7Title": "Reverse Proxy & Caching",
            "stack.c7Desc": "Pengaturan routing lalu lintas layanan di depan aplikasi serta pemanfaatan in-memory caching untuk mempercepat respons sistem.",
            "exp.eyebrow": "GIT LOG --GRAPH",
            "exp.title": "Pengalaman & Pelatihan",
            "exp.subtitle": "Perjalanan teknis dari fondasi perangkat keras hingga cloud engineering dan otomasi DevOps.",
            "exp.e1Date": "Juni 2026 – Sekarang",
            "exp.e1Role": "Cloud Computing Intensive Training",
            "exp.e1Desc": "Pelatihan intensif cloud computing mencakup administrasi Linux, pemrograman Python, networking, cloud security, relational databases, serta layanan inti AWS untuk kesiapan operasional cloud.",
            "exp.e2Date": "Tahun 2025",
            "exp.e2Title": "Teknisi Komputer dan Printer (Internship)",
            "exp.e2Role": "Hardware & Network Support",
            "exp.e2Desc": "Melakukan pemeliharaan, perbaikan perangkat keras komputer dan printer, serta troubleshooting jaringan dasar secara langsung di lingkungan operasional.",
            "proj.eyebrow": "DEPLOYMENTS & LABS",
            "proj.title": "Proyek & Arsitektur",
            "proj.subtitle": "Pilih kategori atau klik kartu proyek untuk melihat diagram arsitektur, masalah yang diselesaikan, dan solusi teknis.",
            "filter.all": "Semua",
            "proj.viewDetail": "Lihat Selengkapnya",
            "proj.liveDemo": "Live Demo",
            "proj.caseStudy": "Baca Studi Kasus Lengkap",
            "proj.featuredBadge": "FEATURED INFRA LAB",
            "proofStrip.containers": "Containers",
            "proofStrip.screenshots": "Bukti Terminal & Grafana",
            "proofStrip.articles": "Artikel LinkedIn",
            "proofStrip.thumbsAria": "Galeri cuplikan bukti lab VPS",
            "lb.close": "Tutup pratinjau",
            "lb.prev": "Gambar sebelumnya",
            "lb.next": "Gambar berikutnya",
            "proj.empty": "Belum ada proyek di kategori ini.",
            "status.live": "Live",
            "status.completed": "Selesai",
            "status.in-progress": "In Progress",
            "cred.eyebrow": "VERIFIED CREDENTIALS",
            "cred.title": "Sertifikasi Resmi",
            "cred.subtitle": "Kredensial cloud yang dapat diverifikasi langsung melalui portal resmi penerbit.",
            "cert.desc": "Sertifikasi resmi dari Amazon Web Services yang memvalidasi pemahaman fundamental arsitektur cloud, keamanan, layanan inti AWS, dan model operasional cloud.",
            "cert.holder": "Pemegang",
            "cert.holderNote": "(nama sesuai sertifikat PDF)",
            "cert.issued": "Terbit",
            "cert.expires": "Berlaku s/d",
            "cert.valId": "Validation ID",
            "cert.copy": "Salin",
            "cert.copied": "Tersalin",
            "cert.viewPdf": "Lihat Sertifikat (PDF)",
            "cert.verify": "Verifikasi AWS",
            "contact.eyebrow": "06 / MARI TERHUBUNG",
            "contact.title": "Terbuka untuk peluang DevOps, Cloud, & Web Engineering.",
            "contact.desc": "Ingin berdiskusi tentang otomasi infrastruktur, deployment container, atau proyek pengembangan web? Silakan hubungi saya melalui kanal berikut.",
            "modal.problem": "Masalah yang Diselesaikan",
            "modal.solution": "Solusi",
            "modal.architecture": "Diagram Arsitektur",
            "modal.archHint": "Hover / fokus komponen untuk detail",
            "modal.stack": "Tech Stack",
            "modal.impact": "Hasil / Dampak",
            "modal.repo": "Repository",
            "modal.demo": "Live Demo",
            "modal.todoRepo": "Repo (TODO)",
            "modal.todoDemo": "Demo (TODO)",
            "modal.articles": "Seri Artikel Dokumentasi (LinkedIn)",
            "modal.highlights": "Sorotan Arsitektur",
            "modal.evidence": "Bukti Live & Screenshot",
            "modal.caseStudyBtn": "Buka Studi Kasus & 22 Bukti Terminal (Tab Baru)",
            "footer.status": "EOF · All systems operational"
        },
        en: {
            skip: "Skip to main content",
            "nav.about": "About",
            "nav.stack": "Capabilities",
            "nav.experience": "Experience",
            "nav.projects": "Projects",
            "nav.credentials": "Credentials",
            "nav.contact": "Contact",
            "pipelineNav.aboutAria": "Jump to About section",
            "pipelineNav.stackAria": "Jump to Capabilities section",
            "pipelineNav.experienceAria": "Jump to Experience section",
            "pipelineNav.projectsAria": "Jump to Projects section",
            "pipelineNav.credentialsAria": "Jump to Credentials section",
            "pipelineNav.contactAria": "Jump to Contact section",
            "status.available": "Available for work",
            "hero.badge": "DevOps & Cloud Engineer · Web Dev Fluent",
            "hero.greeting": "Hi, I'm",
            "hero.headline": "Building resilient, secure, and automated cloud infrastructure — backed by solid web development fluency.",
            "hero.desc": "Focused on Cloud & DevOps operations (AWS, Docker, Kubernetes, Terraform, CI/CD) while understanding modern web application architecture from source code to production delivery.",
            "hero.ctaPrimary": "Explore Projects",
            "hero.downloadCv": "Download CV",
            "metric.focusLabel": "Core Focus",
            "metric.focusVal": "Cloud & DevOps",
            "metric.bridgeLabel": "Edge",
            "metric.bridgeVal": "Web Development",
            "metric.certLabel": "Certification",
            "portrait.status": "Open to Collaborate",
            "mini.certSub": "Valid until 4 Aug 2029",
            "mini.bridgeKicker": "DUAL SKILLSET",
            "mini.bridgeTitle": "Infra + Web Dev",
            "mini.bridgeSub": "Code to Production",
            "cli.label": "Enter terminal command",
            "cli.placeholder": "Type command ('help', 'projects', 'open infak', Tab autocomplete, ↑/↓ history)...",
            "about.eyebrow": "ABOUT ME",
            "about.title": "About Me",
            "about.p1": "My technical journey started in 2025 as a Computer & Printer Technician intern, handling hands-on hardware maintenance and foundational network troubleshooting.",
            "about.p2": "An interest in structured, automated systems led me into cloud computing through the AWS re/Start program and earning the AWS Certified Cloud Practitioner credential in 2026. Today I'm targeting a Cloud & DevOps Engineer role while bringing solid web development skills to bridge code and production operations.",
            "about.statProjectsLabel": "Completed & Live Projects",
            "about.statProjectsNote": "Live & Completed",
            "about.statCertLabel": "Official Certification",
            "about.statYearsLabel": "Years Learning & Practice",
            "about.statYearsNote": "Hardware → Cloud & DevOps",
            "stack.eyebrow": "SYSTEM CAPABILITIES",
            "stack.title": "DevOps & Web Engineering Stack",
            "stack.subtitle": "Combining cloud infrastructure engineering, pipeline automation, and practical web development fundamentals — with honest experience levels.",
            "topo.badge": "PIPELINE · INTERACTIVE",
            "topo.title": "Infrastructure Delivery Topology",
            "topo.desc": "End-to-end delivery flow from code to observability. Hover or focus any node to trace the path, then click to filter matching projects below.",
            "topo.idle": "pipeline standby · 6 nodes",
            "topo.hint": "Click or press Enter on any node to filter projects below",
            "topo.groupAria": "Interactive infrastructure topology diagram",
            "topo.filterPrefix": "Filter projects",
            "topo.cap.developer": "developer · html5, css3, javascript",
            "topo.cap.git": "git · version control, branching, pr",
            "topo.cap.cicd": "ci/cd · github actions, jenkins",
            "topo.cap.container": "container · docker, kubernetes",
            "topo.cap.cloud": "cloud · aws ec2, s3, iam, vpc",
            "topo.cap.monitoring": "monitoring · prometheus, grafana",
            "archive.label": "INTERACTIVE PROJECT ARCHIVE",
            "archive.groupAria": "Interactive project folder archive",
            "archive.idle": "Hover, focus, or tap a folder to preview · click to open project details",
            "archive.openPrefix": "Open project",
            "archive.openBtn": "Open",
            "archive.countSuffix": "active projects",
            "archive.moreSuffix": "more",
            "level.proven": "Used in project",
            "level.learning": "Currently learning",
            "level.basic": "Foundational",
            "stack.learningBadge": "learning",
            "stack.c1Title": "Cloud & Infrastructure",
            "stack.c1Desc": "AWS core services architecture, Linux system administration, network configuration, and foundational cloud security.",
            "stack.c2Title": "Containers & Orchestration",
            "stack.c2Desc": "Packaging applications consistently across environments and managing containerized workloads.",
            "stack.c3Title": "CI/CD & Infrastructure as Code",
            "stack.c3Desc": "Automating builds, testing, server provisioning, and deployment pipelines for repeatable releases.",
            "stack.c4Title": "Scripting & Data",
            "stack.c4Desc": "Writing system automation scripts, CLI tooling, Git workflows, and relational database fundamentals.",
            "stack.c5Title": "Web Development & Application Delivery",
            "stack.c5Desc": "Beyond managing servers and pipelines — I build clean web interfaces and understand how front-end and back-end apps behave in production.",
            "stack.c6Title": "Monitoring & Observability",
            "stack.c6Desc": "Real-time system and application metrics collection paired with dashboard visualization to monitor service health and performance.",
            "stack.c7Title": "Reverse Proxy & Caching",
            "stack.c7Desc": "Routing incoming service traffic in front of applications and leveraging in-memory caching to improve response speed.",
            "exp.eyebrow": "GIT LOG --GRAPH",
            "exp.title": "Experience & Training",
            "exp.subtitle": "Technical journey from hardware & networking foundations to cloud engineering and DevOps automation.",
            "exp.e1Date": "June 2026 – Present",
            "exp.e1Role": "Cloud Computing Intensive Training",
            "exp.e1Desc": "Intensive cloud computing program covering Linux administration, Python scripting, networking, cloud security, relational databases, and AWS core services.",
            "exp.e2Date": "2025",
            "exp.e2Title": "Computer & Printer Technician (Internship)",
            "exp.e2Role": "Hardware & Network Support",
            "exp.e2Desc": "Performed hands-on computer and printer maintenance, hardware repairs, and foundational network troubleshooting in day-to-day operations.",
            "proj.eyebrow": "DEPLOYMENTS & LABS",
            "proj.title": "Projects & Architecture",
            "proj.subtitle": "Filter by category or click any project card to inspect its architecture diagram, problem solved, and technical solution.",
            "filter.all": "All",
            "proj.viewDetail": "View Details",
            "proj.liveDemo": "Live Demo",
            "proj.caseStudy": "Read Full Case Study",
            "proj.featuredBadge": "FEATURED INFRA LAB",
            "proofStrip.containers": "Containers",
            "proofStrip.screenshots": "Terminal & Grafana Proofs",
            "proofStrip.articles": "LinkedIn Articles",
            "proofStrip.thumbsAria": "VPS lab screenshot proof thumbnails",
            "lb.close": "Close preview",
            "lb.prev": "Previous image",
            "lb.next": "Next image",
            "proj.empty": "No projects match this category yet.",
            "status.live": "Live",
            "status.completed": "Completed",
            "status.in-progress": "In Progress",
            "cred.eyebrow": "VERIFIED CREDENTIALS",
            "cred.title": "Official Certification",
            "cred.subtitle": "Cloud credential verifiable directly through the issuer's official verification portal.",
            "cert.desc": "Official Amazon Web Services certification validating foundational cloud architecture, security, AWS core services, and cloud operational practices.",
            "cert.holder": "Holder",
            "cert.holderNote": "(name as listed on certificate PDF)",
            "cert.issued": "Issued",
            "cert.expires": "Expires",
            "cert.valId": "Validation ID",
            "cert.copy": "Copy",
            "cert.copied": "Copied",
            "cert.viewPdf": "View Certificate (PDF)",
            "cert.verify": "Verify on AWS",
            "contact.eyebrow": "06 / CONNECT",
            "contact.title": "Open to DevOps, Cloud, & Web Engineering opportunities.",
            "contact.desc": "Want to collaborate on infrastructure automation, container deployments, or web engineering projects? Reach out through any channel below.",
            "modal.problem": "Problem Solved",
            "modal.solution": "Solution",
            "modal.architecture": "Architecture Diagram",
            "modal.archHint": "Hover / focus any component for details",
            "modal.stack": "Tech Stack",
            "modal.impact": "Results / Impact",
            "modal.repo": "Repository",
            "modal.demo": "Live Demo",
            "modal.todoRepo": "Repo (TODO)",
            "modal.todoDemo": "Demo (TODO)",
            "modal.articles": "Technical Write-up Series (LinkedIn)",
            "modal.highlights": "Key Highlights",
            "modal.evidence": "Live Proofs & Screenshots",
            "modal.caseStudyBtn": "Open Full Case Study & 22 Terminal Proofs (New Tab)",
            "footer.status": "EOF · All systems operational"
        }
    };

    let currentLang = "id";
    let currentFilter = "all";
    let currentCmd = "whoami";
    let openProjectId = null;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // =========================================================================
    // 1. ROLE ROTATOR IN HERO
    // =========================================================================
    const roleRotatorEl = document.getElementById("role-rotator");
    const ROLES = ["Cloud Engineer", "DevOps Engineer", "Web Developer"];
    let roleIdx = 0;

    if (roleRotatorEl) {
        if (prefersReducedMotion.matches) {
            roleRotatorEl.textContent = ROLES.join(" · ");
        } else {
            setInterval(() => {
                roleRotatorEl.classList.add("is-swapping");
                setTimeout(() => {
                    roleIdx = (roleIdx + 1) % ROLES.length;
                    roleRotatorEl.textContent = ROLES[roleIdx];
                    roleRotatorEl.classList.remove("is-swapping");
                }, 220);
            }, 2600);
        }
    }

    // =========================================================================
    // 2. ABOUT PROJECT COUNT (Honest visible non-placeholder count)
    // =========================================================================
    const aboutProjectCountEl = document.getElementById("about-project-count");
    if (aboutProjectCountEl) {
        aboutProjectCountEl.textContent = String(getVisibleProjects().filter((p) => !p.isPlaceholder).length);
    }

    // =========================================================================
    // 3. LANGUAGE TOGGLE (ID / EN)
    // =========================================================================
    const langButtons = document.querySelectorAll(".lang-btn");

    function applyLanguage(lang) {
        currentLang = I18N[lang] ? lang : "id";
        document.documentElement.lang = currentLang;
        try {
            localStorage.setItem("fawwaz-lang", currentLang);
        } catch (e) {}

        const dict = I18N[currentLang];
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (dict[key]) {
                el.setAttribute("placeholder", dict[key]);
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const key = el.getAttribute("data-i18n-aria");
            if (dict[key]) {
                el.setAttribute("aria-label", dict[key]);
            }
        });

        langButtons.forEach((btn) => {
            const isActive = btn.getAttribute("data-lang") === currentLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        renderProjects(currentFilter, false);
        if (openProjectId) {
            populateProjectModal(openProjectId);
        }
        renderCliCommand(currentCmd);
        window.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } }));
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextLang = btn.getAttribute("data-lang");
            if (nextLang !== currentLang) {
                applyLanguage(nextLang);
            }
        });
    });

    // =========================================================================
    // 4. THEME TOGGLE WITH TRANSITION SUPPRESSION (better-ui)
    // =========================================================================
    const themeToggleBtn = document.getElementById("theme-toggle");

    function setThemeWithSuppression(nextTheme) {
        const style = document.createElement("style");
        style.append(document.createTextNode("*,*::before,*::after{transition:none !important}"));
        document.head.append(style);

        document.documentElement.setAttribute("data-theme", nextTheme);
        try {
            localStorage.setItem("fawwaz-theme", nextTheme);
        } catch (e) {}

        void document.body.offsetHeight;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => style.remove());
        });
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
            setThemeWithSuppression(currentTheme === "dark" ? "light" : "dark");
        });
    }

    // =========================================================================
    // 5. FILTERABLE PROJECTS GRID & ACCESSIBLE MODAL + SVG ARCHITECTURE
    // =========================================================================
    const projectsGrid = document.getElementById("projects-grid");
    const filterChips = document.querySelectorAll(".filter-chip");
    const projectModal = document.getElementById("project-modal");
    const modalBackdrop = document.getElementById("project-modal-backdrop");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    let lastFocusedElement = null;

    function getStatusBadgeClass(status) {
        if (status === "live" || status === "completed") return "badge-green";
        if (status === "in-progress") return "badge-amber";
        return "badge-cyan";
    }

    const INDEX_PROOFS = [
        {
            id: "obs-grafana-node-exporter",
            w: 1366, h: 768,
            tag: "GRAFANA · NODE EXPORTER",
            caption: {
                id: "Dashboard Node Exporter via HTTPS: 2 CPU Cores, RAM 2 GiB (42.0% terpakai), CPU 6.3%, uptime 3.4 minggu.",
                en: "HTTPS Grafana Node Exporter dashboard: 2 CPU cores, 42.0% of 2 GiB RAM used, 6.3% CPU, 3.4 weeks uptime."
            }
        },
        {
            id: "obs-docker-stats-final",
            w: 681, h: 536,
            tag: "DOCKER STATS · 12 CONTAINERS",
            caption: {
                id: "12 container berjalan bersamaan di bawah mem_limit ketat dalam batas VPS 2 GiB.",
                en: "All 12 containers running concurrently under explicit mem_limit caps within 2 GiB VPS RAM."
            }
        },
        {
            id: "edge-https-padlock",
            w: 1366, h: 768,
            tag: "TLS · LET'S ENCRYPT PADLOCK",
            caption: {
                id: "Sertifikat HTTPS Let's Encrypt aktif dengan header reverse proxy (IP klien diredaksi).",
                en: "Active Let's Encrypt HTTPS connection and reverse proxy headers (client IP redacted)."
            }
        },
        {
            id: "hardening-ufw-status",
            w: 850, h: 652,
            tag: "SECURITY · UFW FIREWALL",
            caption: {
                id: "Firewall UFW default deny incoming: hanya port 22, 80, dan 443/tcp yang dibuka.",
                en: "UFW default deny incoming policy exposing only ports 22, 80, and 443/tcp."
            }
        },
        {
            id: "data-iso-postgres",
            w: 862, h: 320,
            tag: "ISOLATION · INTERNAL: TRUE",
            caption: {
                id: "Bukti isolasi: nginx-proxy tidak bisa me-resolve postgres, hanya app-go yang terhubung.",
                en: "Isolation proof: nginx-proxy fails DNS resolution for postgres while app-go reaches 172.22.0.2."
            }
        },
        {
            id: "dr-mysql-drop-restore",
            w: 717, h: 523,
            tag: "DRILL · BACKUP & RESTORE",
            caption: {
                id: "Drill bencana MySQL DROP TABLE catatan dilanjutkan pemulihan arsip gzip.",
                en: "Disaster drill dropping MySQL table catatan and restoring cleanly from gzipped mysqldump."
            }
        },
        {
            id: "obs-grafana-cadvisor",
            w: 1366, h: 768,
            tag: "GRAFANA · CADVISOR",
            caption: {
                id: "Telemetri per-container cAdvisor berjalan normal memakai socket containerd moby.",
                en: "Per-container cAdvisor telemetry streaming in Grafana via containerd moby namespace."
            }
        }
    ];

    const idxLbEl = document.getElementById("index-lightbox");
    const idxLbBackdrop = document.getElementById("idx-lb-backdrop");
    const idxLbClose = document.getElementById("idx-lb-close");
    const idxLbPrev = document.getElementById("idx-lb-prev");
    const idxLbNext = document.getElementById("idx-lb-next");
    const idxLbWebp = document.getElementById("idx-lb-webp");
    const idxLbImg = document.getElementById("idx-lb-img");
    const idxLbBadge = document.getElementById("idx-lb-badge");
    const idxLbCaption = document.getElementById("idx-lb-caption");
    const idxLbCounter = document.getElementById("idx-lb-counter");
    let idxLbPos = 0;
    let idxLbTrigger = null;
    let activeLbProofs = INDEX_PROOFS;
    let activeLbBaseDir = "images/vps-lab";

    function renderIndexLbSlide() {
        const list = activeLbProofs || INDEX_PROOFS;
        const item = list[idxLbPos];
        if (!item || !idxLbImg) return;
        const caption = item.caption[currentLang] || item.caption.id;
        if (idxLbWebp) idxLbWebp.srcset = `${activeLbBaseDir}/${item.id}.webp`;
        idxLbImg.src = `${activeLbBaseDir}/${item.id}.jpeg`;
        idxLbImg.alt = caption;
        idxLbImg.width = item.w;
        idxLbImg.height = item.h;
        if (idxLbBadge) idxLbBadge.textContent = item.tag;
        if (idxLbCaption) idxLbCaption.textContent = caption;
        if (idxLbCounter) idxLbCounter.textContent = `${String(idxLbPos + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    }

    function openIndexLightbox(pos, triggerEl = null, proofs = INDEX_PROOFS, baseDir = "images/vps-lab") {
        if (!idxLbEl) return;
        activeLbProofs = Array.isArray(proofs) && proofs.length ? proofs : INDEX_PROOFS;
        activeLbBaseDir = baseDir || "images/vps-lab";
        idxLbPos = (pos + activeLbProofs.length) % activeLbProofs.length;
        idxLbTrigger = triggerEl || document.activeElement;
        renderIndexLbSlide();
        idxLbEl.hidden = false;
        document.body.style.overflow = "hidden";
        if (idxLbClose) idxLbClose.focus();
    }

    function closeIndexLightbox() {
        if (!idxLbEl || idxLbEl.hidden) return;
        idxLbEl.hidden = true;
        if (!projectModal || projectModal.hidden) {
            document.body.style.overflow = "";
        }
        if (idxLbImg) idxLbImg.removeAttribute("src");
        if (idxLbTrigger && typeof idxLbTrigger.focus === "function") {
            idxLbTrigger.focus({ preventScroll: true });
        }
    }

    if (idxLbClose) idxLbClose.addEventListener("click", closeIndexLightbox);
    if (idxLbBackdrop) idxLbBackdrop.addEventListener("click", closeIndexLightbox);
    if (idxLbPrev) idxLbPrev.addEventListener("click", () => { idxLbPos = (idxLbPos - 1 + activeLbProofs.length) % activeLbProofs.length; renderIndexLbSlide(); });
    if (idxLbNext) idxLbNext.addEventListener("click", () => { idxLbPos = (idxLbPos + 1) % activeLbProofs.length; renderIndexLbSlide(); });
    if (idxLbEl) {
        idxLbEl.addEventListener("keydown", (e) => {
            if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeIndexLightbox(); }
            else if (e.key === "ArrowLeft") { e.preventDefault(); idxLbPos = (idxLbPos - 1 + activeLbProofs.length) % activeLbProofs.length; renderIndexLbSlide(); }
            else if (e.key === "ArrowRight") { e.preventDefault(); idxLbPos = (idxLbPos + 1) % activeLbProofs.length; renderIndexLbSlide(); }
        });
    }

    function renderProofStripThumbs() {
        const thumbsHost = document.getElementById("lab-proof-thumbs");
        if (!thumbsHost) return;
        thumbsHost.replaceChildren();
        INDEX_PROOFS.forEach((item, pos) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "proof-strip-thumb";
            btn.setAttribute("aria-label", `${item.tag}: ${item.caption[currentLang]}`);
            const pic = document.createElement("picture");
            const src = document.createElement("source");
            src.type = "image/webp";
            src.srcset = `images/vps-lab/${item.id}.webp`;
            const img = document.createElement("img");
            img.src = `images/vps-lab/${item.id}.jpeg`;
            img.alt = item.tag;
            img.width = item.w;
            img.height = item.h;
            img.loading = "lazy";
            img.decoding = "async";
            pic.append(src, img);
            btn.append(pic);
            btn.addEventListener("click", () => openIndexLightbox(pos, btn));
            thumbsHost.append(btn);
        });
    }

    // Count-up animation for slim Proof Strip
    const proofStripEl = document.getElementById("lab-proof-strip");
    if (proofStripEl && "IntersectionObserver" in window) {
        const statEls = Array.from(proofStripEl.querySelectorAll(".lab-stat-val[data-count]"));
        const stripObs = new IntersectionObserver((entries, o) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            o.disconnect();
            if (prefersReducedMotion.matches) {
                statEls.forEach((el) => { el.textContent = el.getAttribute("data-count"); });
                return;
            }
            const t0 = performance.now();
            const frame = (now) => {
                const p = Math.min(1, (now - t0) / 700);
                const ease = 1 - Math.pow(1 - p, 3);
                statEls.forEach((el) => {
                    el.textContent = String(Math.round(Number(el.getAttribute("data-count")) * ease));
                });
                if (p < 1) requestAnimationFrame(frame);
            };
            requestAnimationFrame(frame);
        }, { threshold: 0.25 });
        stripObs.observe(proofStripEl);
    }

    function createCardSvgPreview(projectId, svgNS) {
        const wrap = document.createElement("div");
        wrap.className = "project-card-visual";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 360 112");
        svg.setAttribute("class", "project-visual-svg");
        svg.setAttribute("aria-hidden", "true");

        if (projectId === "jenkinsfile-generator") {
            const labels = ["Stack & Scale", "Security", "Docker", "Jenkinsfile"];
            labels.forEach((lbl, idx) => {
                const x = 14 + idx * 86;
                if (idx < 3) {
                    const ln = document.createElementNS(svgNS, "line");
                    ln.setAttribute("x1", String(x + 70)); ln.setAttribute("y1", "56");
                    ln.setAttribute("x2", String(x + 86)); ln.setAttribute("y2", "56");
                    ln.setAttribute("class", "pv-wire");
                    svg.append(ln);
                }
                const r = document.createElementNS(svgNS, "rect");
                r.setAttribute("x", String(x)); r.setAttribute("y", "32");
                r.setAttribute("width", "70"); r.setAttribute("height", "48");
                r.setAttribute("rx", "8");
                r.setAttribute("class", idx === 3 ? "pv-box is-hi" : "pv-box");
                const tx = document.createElementNS(svgNS, "text");
                tx.setAttribute("x", String(x + 35)); tx.setAttribute("y", "60");
                tx.setAttribute("text-anchor", "middle");
                tx.setAttribute("class", "pv-txt");
                tx.textContent = lbl;
                svg.append(r, tx);
            });
        } else if (projectId === "n8n-post-content") {
            const labels = ["Sheets", "n8n 26n", "Caddy TLS", "YT/IG/TT"];
            labels.forEach((lbl, idx) => {
                const x = 14 + idx * 86;
                if (idx < 3) {
                    const ln = document.createElementNS(svgNS, "line");
                    ln.setAttribute("x1", String(x + 70)); ln.setAttribute("y1", "56");
                    ln.setAttribute("x2", String(x + 86)); ln.setAttribute("y2", "56");
                    ln.setAttribute("class", "pv-wire");
                    svg.append(ln);
                }
                const r = document.createElementNS(svgNS, "rect");
                r.setAttribute("x", String(x)); r.setAttribute("y", "32");
                r.setAttribute("width", "70"); r.setAttribute("height", "48");
                r.setAttribute("rx", "8");
                r.setAttribute("class", idx === 1 || idx === 3 ? "pv-box is-hi" : "pv-box");
                const tx = document.createElementNS(svgNS, "text");
                tx.setAttribute("x", String(x + 35)); tx.setAttribute("y", "60");
                tx.setAttribute("text-anchor", "middle");
                tx.setAttribute("class", "pv-txt");
                tx.textContent = lbl;
                svg.append(r, tx);
            });
        } else {
            // Simple ledger/UI wireframe for Infak Management System
            const frame = document.createElementNS(svgNS, "rect");
            frame.setAttribute("x", "14"); frame.setAttribute("y", "12");
            frame.setAttribute("width", "332"); frame.setAttribute("height", "88");
            frame.setAttribute("rx", "10"); frame.setAttribute("class", "pv-box");
            svg.append(frame);
            const kpis = [
                { x: 26, y: 24, w: 94, hi: true, t: "Cash Ledger" },
                { x: 132, y: 24, w: 94, hi: false, t: "Entries" },
                { x: 238, y: 24, w: 94, hi: false, t: "Report PDF" }
            ];
            kpis.forEach((k) => {
                const b = document.createElementNS(svgNS, "rect");
                b.setAttribute("x", String(k.x)); b.setAttribute("y", String(k.y));
                b.setAttribute("width", String(k.w)); b.setAttribute("height", "28");
                b.setAttribute("rx", "6"); b.setAttribute("class", k.hi ? "pv-box is-hi" : "pv-box");
                const tx = document.createElementNS(svgNS, "text");
                tx.setAttribute("x", String(k.x + k.w / 2)); tx.setAttribute("y", "42");
                tx.setAttribute("text-anchor", "middle"); tx.setAttribute("class", "pv-txt");
                tx.textContent = k.t;
                svg.append(b, tx);
            });
            [64, 78].forEach((y, i) => {
                const bar = document.createElementNS(svgNS, "line");
                bar.setAttribute("x1", "26"); bar.setAttribute("y1", String(y));
                bar.setAttribute("x2", i === 0 ? "320" : "245"); bar.setAttribute("y2", String(y));
                bar.setAttribute("class", "pv-wire");
                svg.append(bar);
            });
        }
        wrap.append(svg);
        return wrap;
    }

    function renderProjects(filter, animate = true) {
        if (!projectsGrid) return;
        currentFilter = filter;
        const dict = I18N[currentLang];

        filterChips.forEach((chip) => {
            const active = chip.getAttribute("data-filter") === filter;
            chip.classList.toggle("active", active);
            chip.setAttribute("aria-pressed", String(active));
        });

        window.dispatchEvent(new CustomEvent("portfolio:filterchange", { detail: { filter } }));

        const visibleProjects = getVisibleProjects();
        const filtered = (filter === "all"
            ? visibleProjects
            : visibleProjects.filter((p) => p.tags.includes(filter))
        ).slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

        projectsGrid.replaceChildren();
        renderProofStripThumbs();

        if (filtered.length === 0) {
            const empty = document.createElement("div");
            empty.className = "surface-card project-empty";
            empty.textContent = dict["proj.empty"];
            projectsGrid.append(empty);
            return;
        }

        const svgNS = "http://www.w3.org/2000/svg";

        filtered.forEach((project, idx) => {
            const card = document.createElement("article");
            card.className = project.featured
                ? "surface-card project-card project-card-featured"
                : "surface-card project-card";
            if (animate) {
                card.classList.add("is-entering");
                card.style.animationDelay = `${idx * 55}ms`;
            }
            card.setAttribute("data-project-id", project.id);

            const infoCol = document.createElement("div");
            infoCol.className = "project-card-info";

            const topMeta = document.createElement("div");
            topMeta.className = "card-top-meta";

            const statusBadge = document.createElement("span");
            statusBadge.className = `badge-pill ${getStatusBadgeClass(project.status)} mono`;
            const dot = document.createElement("span");
            dot.className = "status-dot";
            dot.setAttribute("aria-hidden", "true");
            const statusText = document.createElement("span");
            statusText.textContent = dict[`status.${project.status}`] || project.status;
            statusBadge.append(dot, statusText);
            topMeta.append(statusBadge);

            if (project.featured) {
                const featPill = document.createElement("span");
                featPill.className = "badge-pill badge-cyan mono";
                featPill.textContent = (project.featuredBadge && project.featuredBadge[currentLang]) || dict["proj.featuredBadge"];
                topMeta.append(featPill);
            }

            if (project.isPlaceholder) {
                const todoPill = document.createElement("span");
                todoPill.className = "badge-pill badge-todo mono";
                todoPill.textContent = "TODO";
                topMeta.append(todoPill);
            }

            const title = document.createElement("h3");
            title.className = "showcase-title";
            title.textContent = project.title[currentLang];

            const desc = document.createElement("p");
            desc.className = "showcase-desc";
            desc.textContent = project.summary[currentLang];

            const tagList = document.createElement("ul");
            tagList.className = "tag-list";
            project.techStack.slice(0, project.featured ? 8 : 6).forEach((tech) => {
                const li = document.createElement("li");
                li.className = "tech-tag";
                li.textContent = tech;
                tagList.append(li);
            });

            const footer = document.createElement("div");
            footer.className = "project-card-footer";

            const detailBtn = document.createElement("button");
            detailBtn.type = "button";
            detailBtn.className = "btn btn-sm btn-trailing-icon project-detail-btn";
            detailBtn.setAttribute("aria-label", `${dict["proj.viewDetail"]}: ${project.title[currentLang]}`);
            const btnLabel = document.createElement("span");
            btnLabel.textContent = dict["proj.viewDetail"];

            const arrowSvg = document.createElementNS(svgNS, "svg");
            arrowSvg.setAttribute("width", "15"); arrowSvg.setAttribute("height", "15");
            arrowSvg.setAttribute("viewBox", "0 0 24 24"); arrowSvg.setAttribute("fill", "none");
            arrowSvg.setAttribute("stroke", "currentColor"); arrowSvg.setAttribute("stroke-width", "2");
            arrowSvg.setAttribute("stroke-linecap", "round"); arrowSvg.setAttribute("stroke-linejoin", "round");
            arrowSvg.setAttribute("aria-hidden", "true");
            const line = document.createElementNS(svgNS, "line");
            line.setAttribute("x1", "5"); line.setAttribute("y1", "12"); line.setAttribute("x2", "19"); line.setAttribute("y2", "12");
            const poly = document.createElementNS(svgNS, "polyline");
            poly.setAttribute("points", "12 5 19 12 12 19");
            arrowSvg.append(line, poly);
            detailBtn.append(btnLabel, arrowSvg);
            detailBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                openProjectModal(project.id, detailBtn);
            });
            footer.append(detailBtn);

            const cardActionUrl = project.caseStudyUrl
                ? project.caseStudyUrl
                : (project.demoUrl && !project.demoUrl.startsWith("#TODO") ? project.demoUrl : "");

            if (cardActionUrl) {
                const isCaseStudy = Boolean(project.caseStudyUrl);
                const actionLabelText = isCaseStudy ? dict["proj.caseStudy"] : dict["proj.liveDemo"];
                const demoLink = document.createElement("a");
                demoLink.href = cardActionUrl;
                demoLink.target = "_blank";
                demoLink.rel = "noopener noreferrer";
                demoLink.className = isCaseStudy
                    ? "btn btn-sm btn-primary btn-trailing-icon project-demo-link"
                    : "btn btn-sm btn-secondary btn-trailing-icon project-demo-link";
                demoLink.setAttribute("aria-label", `${actionLabelText}: ${project.title[currentLang]}`);
                const demoText = document.createElement("span");
                demoText.textContent = actionLabelText;

                const extSvg = document.createElementNS(svgNS, "svg");
                extSvg.setAttribute("width", "14"); extSvg.setAttribute("height", "14");
                extSvg.setAttribute("viewBox", "0 0 24 24"); extSvg.setAttribute("fill", "none");
                extSvg.setAttribute("stroke", "currentColor"); extSvg.setAttribute("stroke-width", "2");
                extSvg.setAttribute("stroke-linecap", "round"); extSvg.setAttribute("stroke-linejoin", "round");
                extSvg.setAttribute("aria-hidden", "true");
                const p1 = document.createElementNS(svgNS, "path"); p1.setAttribute("d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6");
                const p2 = document.createElementNS(svgNS, "polyline"); p2.setAttribute("points", "15 3 21 3 21 9");
                const l1 = document.createElementNS(svgNS, "line"); l1.setAttribute("x1", "10"); l1.setAttribute("y1", "14"); l1.setAttribute("x2", "21"); l1.setAttribute("y2", "3");
                extSvg.append(p1, p2, l1);
                demoLink.append(demoText, extSvg);
                demoLink.addEventListener("click", (event) => event.stopPropagation());
                footer.append(demoLink);
            }

            if (project.featured) {
                const kpiRow = document.createElement("div");
                kpiRow.className = "featured-kpi-row";
                (project.metrics || []).forEach((m) => {
                    const pill = document.createElement("div");
                    pill.className = "featured-kpi-pill";
                    pill.innerHTML = `<span class="featured-kpi-val">${m.value}</span><span class="featured-kpi-lbl mono"></span>`;
                    pill.querySelector(".featured-kpi-lbl").textContent = m.label[currentLang];
                    kpiRow.append(pill);
                });
                infoCol.append(topMeta, title, desc, kpiRow, tagList, footer);

                // Featured right visual column: per-project hero screenshot + mini proof thumb row
                const cardProofs = Array.isArray(project.proofs) && project.proofs.length > 0 ? project.proofs : INDEX_PROOFS;
                const proofBaseDir = project.proofsDir || "images/vps-lab";
                const heroIdx = Number.isInteger(project.heroProofIdx) && cardProofs[project.heroProofIdx] ? project.heroProofIdx : 0;
                const heroProof = cardProofs[heroIdx];
                const miniEntries = cardProofs
                    .map((pf, origIdx) => ({ pf, origIdx }))
                    .filter((entry) => entry.origIdx !== heroIdx)
                    .slice(0, 4);

                const mediaCol = document.createElement("div");
                mediaCol.className = "featured-media-col";
                const mainShot = document.createElement("button");
                mainShot.type = "button";
                mainShot.className = "featured-main-shot";
                mainShot.setAttribute("aria-label", heroProof.caption[currentLang]);
                const pic = document.createElement("picture");
                const s = document.createElement("source"); s.type = "image/webp"; s.srcset = `${proofBaseDir}/${heroProof.id}.webp`;
                const im = document.createElement("img");
                im.src = `${proofBaseDir}/${heroProof.id}.jpeg`;
                im.alt = heroProof.caption[currentLang];
                im.width = heroProof.w; im.height = heroProof.h; im.loading = "lazy"; im.decoding = "async";
                pic.append(s, im);
                mainShot.append(pic);
                mainShot.addEventListener("click", (e) => { e.stopPropagation(); openIndexLightbox(heroIdx, mainShot, cardProofs, proofBaseDir); });

                const miniRow = document.createElement("div");
                miniRow.className = "featured-mini-strip";
                miniEntries.forEach(({ pf, origIdx }) => {
                    const tb = document.createElement("button");
                    tb.type = "button";
                    tb.className = "featured-mini-btn";
                    tb.setAttribute("aria-label", pf.caption[currentLang]);
                    const tp = document.createElement("picture");
                    const ts = document.createElement("source"); ts.type = "image/webp"; ts.srcset = `${proofBaseDir}/${pf.id}.webp`;
                    const ti = document.createElement("img");
                    ti.src = `${proofBaseDir}/${pf.id}.jpeg`; ti.alt = pf.tag;
                    ti.width = pf.w; ti.height = pf.h; ti.loading = "lazy"; ti.decoding = "async";
                    tp.append(ts, ti);
                    tb.append(tp);
                    tb.addEventListener("click", (e) => { e.stopPropagation(); openIndexLightbox(origIdx, tb, cardProofs, proofBaseDir); });
                    miniRow.append(tb);
                });

                mediaCol.append(mainShot, miniRow);
                card.append(infoCol, mediaCol);
            } else {
                const visual = createCardSvgPreview(project.id, svgNS);
                infoCol.append(topMeta, visual, title, desc, tagList, footer);
                card.append(infoCol);
            }

            card.addEventListener("click", () => {
                if (project.caseStudyUrl) {
                    window.open(project.caseStudyUrl, "_blank", "noopener,noreferrer");
                } else {
                    openProjectModal(project.id, detailBtn);
                }
            });
            projectsGrid.append(card);
        });
    }

    filterChips.forEach((chip, idx) => {
        chip.addEventListener("click", () => {
            renderProjects(chip.getAttribute("data-filter"), true);
        });

        chip.addEventListener("keydown", (event) => {
            const arr = Array.from(filterChips);
            let next = null;
            if (event.key === "ArrowRight") {
                next = arr[(idx + 1) % arr.length];
            } else if (event.key === "ArrowLeft") {
                next = arr[(idx - 1 + arr.length) % arr.length];
            } else if (event.key === "Home") {
                next = arr[0];
            } else if (event.key === "End") {
                next = arr[arr.length - 1];
            }
            if (next) {
                event.preventDefault();
                next.focus();
                renderProjects(next.getAttribute("data-filter"), true);
            }
        });
    });

    function buildArchitectureSvg(project) {
        const container = document.getElementById("modal-arch-svg");
        const tooltipEl = document.getElementById("modal-arch-tooltip");
        if (!container || !tooltipEl) return;

        container.replaceChildren();
        const arch = project.architecture;
        const nodes = arch.nodes;
        const isTopology = arch.layout === "topology" && Array.isArray(arch.zones);

        const boxW = 132;
        const boxH = 58;
        const gap = 42;
        const padX = 16;
        const padY = 20;
        const totalW = isTopology ? arch.width : (padX * 2 + nodes.length * boxW + (nodes.length - 1) * gap);
        const totalH = isTopology ? arch.height : (boxH + padY * 2);

        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", `0 0 ${totalW} ${totalH}`);
        svg.setAttribute("class", "arch-svg");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", `${I18N[currentLang]["modal.architecture"]}: ${project.title[currentLang]}`);

        const defs = document.createElementNS(svgNS, "defs");
        const marker = document.createElementNS(svgNS, "marker");
        marker.setAttribute("id", "arch-arrow");
        marker.setAttribute("viewBox", "0 0 10 10");
        marker.setAttribute("refX", "8");
        marker.setAttribute("refY", "5");
        marker.setAttribute("markerWidth", "6");
        marker.setAttribute("markerHeight", "6");
        marker.setAttribute("orient", "auto-start-reverse");

        const arrowPath = document.createElementNS(svgNS, "path");
        arrowPath.setAttribute("d", "M 0 1 L 10 5 L 0 9 z");
        arrowPath.setAttribute("fill", "var(--accent-green)");
        marker.append(arrowPath);
        defs.append(marker);
        svg.append(defs);

        const updateTooltip = (nodeIndex) => {
            const node = nodes[nodeIndex];
            tooltipEl.textContent = `${node.label}: ${node.tooltip[currentLang]}`;
            svg.querySelectorAll(".arch-node").forEach((g, idx) => {
                g.classList.toggle("is-active", idx === nodeIndex);
            });
        };

        if (isTopology) {
            arch.zones.forEach((zone) => {
                const zRect = document.createElementNS(svgNS, "rect");
                zRect.setAttribute("x", String(zone.x));
                zRect.setAttribute("y", String(zone.y));
                zRect.setAttribute("width", String(zone.w));
                zRect.setAttribute("height", String(zone.h));
                zRect.setAttribute("rx", "12");
                zRect.setAttribute("class", zone.isolated ? "arch-zone-rect is-isolated" : "arch-zone-rect");

                const zLabel = document.createElementNS(svgNS, "text");
                zLabel.setAttribute("x", String(zone.x + 12));
                zLabel.setAttribute("y", String(zone.y + 16));
                zLabel.setAttribute("class", zone.isolated ? "arch-zone-label is-isolated" : "arch-zone-label");
                zLabel.textContent = zone.label[currentLang];

                svg.append(zRect, zLabel);
            });

            const nodeMap = new Map(nodes.map((n) => [n.id, n]));
            (arch.edges || []).forEach((edge) => {
                const a = nodeMap.get(edge.from);
                const b = nodeMap.get(edge.to);
                if (!a || !b) return;

                const ax = a.x + a.w / 2;
                const ay = a.y + a.h / 2;
                const bx = b.x + b.w / 2;
                const by = b.y + b.h / 2;

                let x1 = ax;
                let y1 = ay;
                let x2 = bx;
                let y2 = by;

                if (Math.abs(a.y - b.y) < 16) {
                    const dir = bx >= ax ? 1 : -1;
                    x1 = dir > 0 ? a.x + a.w + 2 : a.x - 2;
                    x2 = dir > 0 ? b.x - 4 : b.x + b.w + 4;
                } else if (by > ay) {
                    y1 = a.y + a.h + 2;
                    y2 = b.y - 4;
                } else {
                    y1 = a.y - 2;
                    y2 = b.y + b.h + 4;
                }

                const line = document.createElementNS(svgNS, "line");
                line.setAttribute("x1", String(x1));
                line.setAttribute("y1", String(y1));
                line.setAttribute("x2", String(x2));
                line.setAttribute("y2", String(y2));
                line.setAttribute("class", "arch-flow-line");
                line.setAttribute("marker-end", "url(#arch-arrow)");
                svg.append(line);
            });
        }

        nodes.forEach((node, idx) => {
            const w = isTopology ? node.w : boxW;
            const h = isTopology ? node.h : boxH;
            const x = isTopology ? node.x : (padX + idx * (boxW + gap));
            const y = isTopology ? node.y : padY;

            if (!isTopology && idx < nodes.length - 1) {
                const x1 = x + w + 2;
                const x2 = x + w + gap - 4;
                const cy = y + h / 2;

                const line = document.createElementNS(svgNS, "line");
                line.setAttribute("x1", String(x1));
                line.setAttribute("y1", String(cy));
                line.setAttribute("x2", String(x2));
                line.setAttribute("y2", String(cy));
                line.setAttribute("class", "arch-flow-line");
                line.setAttribute("marker-end", "url(#arch-arrow)");
                svg.append(line);
            }

            const g = document.createElementNS(svgNS, "g");
            g.setAttribute("class", "arch-node");
            g.setAttribute("tabindex", "0");
            g.setAttribute("role", "button");
            g.setAttribute("aria-label", `${node.label} — ${node.tooltip[currentLang]}`);

            const rect = document.createElementNS(svgNS, "rect");
            rect.setAttribute("x", String(x));
            rect.setAttribute("y", String(y));
            rect.setAttribute("width", String(w));
            rect.setAttribute("height", String(h));
            rect.setAttribute("rx", "10");
            rect.setAttribute("class", "arch-node-box");

            const title = document.createElementNS(svgNS, "text");
            title.setAttribute("x", String(x + w / 2));
            title.setAttribute("y", String(y + (h > 60 ? 26 : 24)));
            title.setAttribute("text-anchor", "middle");
            title.setAttribute("class", "arch-node-title");
            title.textContent = node.label;

            const sub = document.createElementNS(svgNS, "text");
            sub.setAttribute("x", String(x + w / 2));
            sub.setAttribute("y", String(y + (h > 60 ? 44 : 41)));
            sub.setAttribute("text-anchor", "middle");
            sub.setAttribute("class", "arch-node-sub");
            sub.textContent = node.sub;

            g.append(rect, title, sub);
            g.addEventListener("mouseenter", () => updateTooltip(idx));
            g.addEventListener("focus", () => updateTooltip(idx));
            g.addEventListener("click", () => updateTooltip(idx));
            svg.append(g);
        });

        container.append(svg);
        updateTooltip(0);
    }

    function populateProjectModal(projectId) {
        const project = getVisibleProjects().find((p) => p.id === projectId);
        if (!project) return;
        const dict = I18N[currentLang];

        const statusBadge = document.getElementById("modal-status-badge");
        const todoBadge = document.getElementById("modal-todo-badge");
        const titleEl = document.getElementById("modal-project-title");
        const summaryEl = document.getElementById("modal-project-summary");
        const metricsStrip = document.getElementById("modal-metrics-strip");
        const problemEl = document.getElementById("modal-problem");
        const solutionEl = document.getElementById("modal-solution");
        const impactEl = document.getElementById("modal-impact");
        const stackEl = document.getElementById("modal-tech-stack");
        const articlesSection = document.getElementById("modal-articles-section");
        const articlesList = document.getElementById("modal-articles-list");
        const highlightsSection = document.getElementById("modal-highlights-section");
        const highlightsList = document.getElementById("modal-highlights-list");
        const evidenceSection = document.getElementById("modal-evidence-section");
        const evidenceGrid = document.getElementById("modal-evidence-grid");
        const repoBtn = document.getElementById("modal-repo-btn");
        const demoBtn = document.getElementById("modal-demo-btn");
        const repoLabel = document.getElementById("modal-repo-label");
        const demoLabel = document.getElementById("modal-demo-label");

        if (statusBadge) {
            statusBadge.className = `badge-pill ${getStatusBadgeClass(project.status)} mono`;
            statusBadge.textContent = dict[`status.${project.status}`] || project.status;
        }
        if (todoBadge) {
            todoBadge.hidden = !project.isPlaceholder;
        }
        if (titleEl) titleEl.textContent = project.title[currentLang];
        if (summaryEl) summaryEl.textContent = project.summary[currentLang];

        if (metricsStrip) {
            metricsStrip.replaceChildren();
            const hasMetrics = Array.isArray(project.metrics) && project.metrics.length > 0;
            metricsStrip.hidden = !hasMetrics;
            if (hasMetrics) {
                project.metrics.forEach((m) => {
                    const pill = document.createElement("div");
                    pill.className = "modal-metric-pill";
                    const val = document.createElement("span");
                    val.className = "modal-metric-val";
                    val.textContent = m.value;
                    const lbl = document.createElement("span");
                    lbl.className = "modal-metric-lbl";
                    lbl.textContent = m.label[currentLang];
                    pill.append(val, lbl);
                    metricsStrip.append(pill);
                });
            }
        }

        if (problemEl) problemEl.textContent = project.problem[currentLang];
        if (solutionEl) solutionEl.textContent = project.solution[currentLang];
        if (impactEl) impactEl.textContent = project.impact[currentLang];

        if (stackEl) {
            stackEl.replaceChildren();
            project.techStack.forEach((tech) => {
                const li = document.createElement("li");
                li.className = "tech-tag";
                li.textContent = tech;
                stackEl.append(li);
            });
        }

        if (highlightsSection && highlightsList) {
            highlightsList.replaceChildren();
            const hasHighlights = Array.isArray(project.highlights) && project.highlights.length > 0;
            highlightsSection.hidden = !hasHighlights;
            if (hasHighlights) {
                project.highlights.forEach((h, i) => {
                    const card = document.createElement("div");
                    card.className = "modal-highlight-card";
                    const num = document.createElement("span");
                    num.className = "modal-highlight-num mono";
                    num.textContent = String(i + 1).padStart(2, "0");
                    const title = document.createElement("h4");
                    title.className = "modal-highlight-title";
                    title.textContent = h.title[currentLang];
                    const desc = document.createElement("p");
                    desc.className = "modal-highlight-desc";
                    desc.textContent = h.desc[currentLang];
                    card.append(num, title, desc);
                    highlightsList.append(card);
                });
            }
        }

        if (evidenceSection && evidenceGrid) {
            evidenceGrid.replaceChildren();
            const hasProofs = Array.isArray(project.proofs) && project.proofs.length > 0;
            evidenceSection.hidden = !hasProofs;
            if (hasProofs) {
                const baseDir = project.proofsDir || "images/vps-lab";
                project.proofs.forEach((pf, idx) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "evidence-card";
                    btn.setAttribute("aria-label", `${pf.tag}: ${pf.caption[currentLang]}`);
                    const wrap = document.createElement("div");
                    wrap.className = "evidence-thumb-wrap";
                    const pic = document.createElement("picture");
                    const src = document.createElement("source");
                    src.type = "image/webp";
                    src.srcset = `${baseDir}/${pf.id}.webp`;
                    const img = document.createElement("img");
                    img.src = `${baseDir}/${pf.id}.jpeg`;
                    img.alt = pf.caption[currentLang];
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
                    cap.textContent = pf.caption[currentLang];
                    meta.append(tag, cap);
                    btn.append(wrap, meta);
                    btn.addEventListener("click", () => openIndexLightbox(idx, btn, project.proofs, baseDir));
                    evidenceGrid.append(btn);
                });
            }
        }

        if (articlesSection && articlesList) {
            articlesList.replaceChildren();
            const hasArticles = Array.isArray(project.articles) && project.articles.length > 0;
            articlesSection.hidden = !hasArticles;
            if (hasArticles) {
                project.articles.forEach((art) => {
                    const a = document.createElement("a");
                    a.href = art.url;
                    a.target = "_blank";
                    a.rel = "noopener noreferrer";
                    a.className = "modal-article-link";
                    const partSpan = document.createElement("span");
                    partSpan.className = "modal-article-part mono";
                    partSpan.textContent = `${art.part} · LinkedIn ↗`;
                    const titleSpan = document.createElement("span");
                    titleSpan.className = "modal-article-title";
                    titleSpan.textContent = art.title[currentLang];
                    a.append(partSpan, titleSpan);
                    articlesList.append(a);
                });
            }
        }

        const repoIsTodo = !project.repoUrl || project.repoUrl.startsWith("#TODO");
        const primaryUrl = project.caseStudyUrl || project.demoUrl;
        const primaryMissing = !primaryUrl;
        const primaryIsTodo = typeof primaryUrl === "string" && primaryUrl.startsWith("#TODO");

        if (repoBtn && repoLabel) {
            repoBtn.href = repoIsTodo ? "#projects" : project.repoUrl;
            repoBtn.classList.toggle("btn-disabled-todo", repoIsTodo);
            repoBtn.setAttribute("aria-disabled", String(repoIsTodo));
            if (repoIsTodo) {
                repoBtn.removeAttribute("target");
                repoLabel.textContent = dict["modal.todoRepo"];
            } else {
                repoBtn.target = "_blank";
                repoLabel.textContent = dict["modal.repo"];
            }
        }

        if (demoBtn && demoLabel) {
            demoBtn.hidden = primaryMissing;
            if (!primaryMissing) {
                demoBtn.href = primaryIsTodo ? "#projects" : primaryUrl;
                demoBtn.classList.toggle("btn-disabled-todo", primaryIsTodo);
                demoBtn.setAttribute("aria-disabled", String(primaryIsTodo));
                if (primaryIsTodo) {
                    demoBtn.removeAttribute("target");
                    demoLabel.textContent = dict["modal.todoDemo"];
                } else {
                    demoBtn.target = "_blank";
                    demoLabel.textContent = project.caseStudyUrl
                        ? ((project.caseStudyBtn && project.caseStudyBtn[currentLang]) || dict["modal.caseStudyBtn"])
                        : dict["modal.demo"];
                }
            }
        }

        buildArchitectureSvg(project);
    }

    function openProjectModal(projectId, triggerEl = null) {
        if (!projectModal || !modalBackdrop) return;
        const project = PROJECTS.find((p) => p.id === projectId);
        if (!project) return;

        lastFocusedElement = triggerEl || document.activeElement;
        openProjectId = projectId;
        populateProjectModal(projectId);

        modalBackdrop.hidden = false;
        projectModal.hidden = false;
        projectModal.classList.add("is-open");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        const modalBody = document.getElementById("modal-body");
        if (modalBody) modalBody.scrollTop = 0;

        if (modalCloseBtn) {
            modalCloseBtn.focus();
        }
    }

    function closeProjectModal() {
        if (!projectModal || !modalBackdrop || projectModal.hidden) return;
        projectModal.classList.remove("is-open");
        projectModal.setAttribute("aria-hidden", "true");
        projectModal.hidden = true;
        modalBackdrop.hidden = true;
        document.body.style.overflow = "";
        openProjectId = null;

        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus({ preventScroll: true });
        }
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
    }
    ["modal-repo-btn", "modal-demo-btn"].forEach((btnId) => {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.addEventListener("click", (event) => {
                if (btn.getAttribute("aria-disabled") === "true") {
                    event.preventDefault();
                }
            });
        }
    });
    if (projectModal) {
        projectModal.addEventListener("click", (event) => {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });

        projectModal.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeProjectModal();
                return;
            }
            if (event.key !== "Tab") return;

            const focusable = Array.from(
                projectModal.querySelectorAll(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
            ).filter((el) => !el.hidden && el.offsetParent !== null);

            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    // =========================================================================
    // 7. EXPANDED INTERACTIVE CLI (History, Tab Autocomplete, Suggestions, Open)
    // =========================================================================
    const cliOutput = document.getElementById("cli-output");
    const cliForm = document.getElementById("cli-form");
    const cliInput = document.getElementById("cli-input");
    const cliPresets = document.querySelectorAll(".cli-preset");

    const CLI_COMMANDS = [
        "help",
        "whoami",
        "stack",
        "cert",
        "projects",
        "open",
        "contact",
        "cat resume",
        "theme dark",
        "theme light",
        "lang id",
        "lang en",
        "clear"
    ];
    const cmdHistory = [];
    let historyCursor = 0;

    function levenshtein(a, b) {
        const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
        for (let i = 0; i <= a.length; i++) dp[i][0] = i;
        for (let j = 0; j <= b.length; j++) dp[0][j] = j;
        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
            }
        }
        return dp[a.length][b.length];
    }

    function findClosestCommand(input) {
        let best = null;
        let bestDist = Infinity;
        CLI_COMMANDS.forEach((cmd) => {
            const d = levenshtein(input, cmd);
            if (d < bestDist) {
                bestDist = d;
                best = cmd;
            }
        });
        return bestDist <= 3 ? best : null;
    }

    function getCliLines(cmdName) {
        const isId = currentLang === "id";
        if (cmdName === "whoami") {
            return [
                { type: "cmd", text: "$ whoami" },
                { type: "kv", key: isId ? "nama    :" : "name    :", val: "Fawwaz Fadel Rahman" },
                { type: "kv", key: isId ? "peran   :" : "role    :", val: "Cloud & DevOps Engineer (Web Dev Fluent)" },
                { type: "kv", key: "status  :", val: isId ? "available_for_work — siap berkontribusi" : "available_for_work — ready to contribute" }
            ];
        }
        if (cmdName === "stack") {
            return [
                { type: "cmd", text: "$ stack --all" },
                { type: "kv", key: "cloud   :", val: "AWS (CCP Certified), Linux, UFW, Fail2ban, Certbot TLS" },
                { type: "kv", key: "ops     :", val: "Docker Compose (Internal Networks), Nginx Reverse Proxy, Jenkins, GitHub Actions" },
                { type: "kv", key: "monitor :", val: "Prometheus, Grafana, cAdvisor, Node Exporter, Redis LRU" },
                { type: "kv", key: "data/js :", val: "PostgreSQL, MySQL, MongoDB, Bash, Python, HTML5/CSS3/JS" }
            ];
        }
        if (cmdName === "cert") {
            return [
                { type: "cmd", text: "$ aws --verify-credential" },
                { type: "kv", key: isId ? "sertifikat :" : "credential :", val: "AWS Certified Cloud Practitioner (Fawwaz Fr)" },
                { type: "kv", key: isId ? "masa_aktif :" : "validity   :", val: "4 Aug 2026 -> 4 Aug 2029" },
                { type: "kv", key: isId ? "validasi   :" : "verify_id  :", val: "7ebc4ecc7d044e519d00e1e18565bc2b (aws.amazon.com/verification)" }
            ];
        }
        if (cmdName === "projects") {
            const rows = [{ type: "cmd", text: "$ ls -la ./projects" }];
            getVisibleProjects().forEach((p) => {
                rows.push({
                    type: "kv",
                    key: `${p.id} :`,
                    val: `[${p.status}] ${p.title[currentLang]}`
                });
            });
            rows.push({
                type: "muted",
                text: isId
                    ? "Tip: ketik 'open <id>' (contoh: 'open infak-management-system') untuk membuka detail."
                    : "Tip: type 'open <id>' (e.g. 'open infak-management-system') to inspect project details."
            });
            return rows;
        }
        if (cmdName === "contact") {
            return [
                { type: "cmd", text: "$ cat ./contact.txt" },
                { type: "kv", key: "github    :", val: "github.com/Fawwazfara" },
                { type: "kv", key: "linkedin  :", val: "linkedin.com/in/fawwaz-fadel-rahman-430360310" },
                { type: "kv", key: "instagram :", val: "instagram.com/wwaz.py" }
            ];
        }
        if (cmdName === "cat resume") {
            return [
                { type: "cmd", text: "$ cat resume.md" },
                { type: "kv", key: isId ? "profil      :" : "profile     :", val: "Fawwaz Fadel Rahman — Cloud & DevOps Engineer · Web Dev Fluent" },
                { type: "kv", key: isId ? "pelatihan   :" : "training    :", val: "AWS re/Start Program (Jun 2026 – Present)" },
                { type: "kv", key: isId ? "pengalaman  :" : "experience  :", val: isId ? "Teknisi Komputer & Printer Internship (2025)" : "Computer & Printer Technician Internship (2025)" },
                { type: "kv", key: isId ? "sertifikasi :" : "credential  :", val: "AWS Certified Cloud Practitioner (2026–2029)" }
            ];
        }
        if (cmdName === "help") {
            return [
                { type: "cmd", text: "$ help" },
                {
                    type: "muted",
                    text: isId
                        ? "Perintah: help, whoami, stack, cert, projects, open <id>, contact, cat resume, theme dark|light, lang id|en, clear"
                        : "Commands: help, whoami, stack, cert, projects, open <id>, contact, cat resume, theme dark|light, lang id|en, clear"
                },
                {
                    type: "muted",
                    text: isId
                        ? "Shortcut: Tab untuk autocomplete · Panah ↑/↓ untuk riwayat perintah."
                        : "Shortcuts: Tab to autocomplete · ↑/↓ arrows for command history."
                }
            ];
        }
        return null;
    }

    function renderCliLines(lines) {
        if (!cliOutput) return;
        cliOutput.replaceChildren();

        lines.forEach((item, index) => {
            const row = document.createElement("div");
            row.style.setProperty("--line-index", String(index));
            if (item.type === "cmd") {
                row.className = "cli-line-cmd cli-line-enter";
                row.textContent = item.text;
            } else if (item.type === "kv") {
                row.className = "cli-line-enter";
                const keySpan = document.createElement("span");
                keySpan.className = "cli-line-key";
                keySpan.textContent = item.key + " ";

                const valSpan = document.createElement("span");
                valSpan.className = "cli-line-val";
                valSpan.textContent = item.val;

                row.append(keySpan, valSpan);
            } else if (item.type === "warn") {
                row.className = "cli-line-warn cli-line-enter";
                row.textContent = item.text;
            } else {
                row.className = "cli-line-muted cli-line-enter";
                row.textContent = item.text;
            }
            cliOutput.append(row);
        });
    }

    function renderCliCommand(cmdName) {
        currentCmd = cmdName;
        cliPresets.forEach((btn) => {
            const match = btn.getAttribute("data-cmd") === cmdName;
            btn.classList.toggle("active", match);
            btn.setAttribute("aria-pressed", String(match));
        });

        if (cmdName === "clear") {
            if (cliOutput) cliOutput.replaceChildren();
            return;
        }

        const lines = getCliLines(cmdName);
        if (lines) {
            renderCliLines(lines);
        }
    }

    cliPresets.forEach((btn) => {
        btn.addEventListener("click", () => {
            renderCliCommand(btn.getAttribute("data-cmd"));
        });
    });

    if (cliForm && cliInput) {
        cliInput.addEventListener("keydown", (event) => {
            if (event.key === "ArrowUp") {
                if (cmdHistory.length === 0) return;
                event.preventDefault();
                historyCursor = Math.max(0, historyCursor - 1);
                cliInput.value = cmdHistory[historyCursor];
            } else if (event.key === "ArrowDown") {
                if (cmdHistory.length === 0) return;
                event.preventDefault();
                historyCursor = Math.min(cmdHistory.length, historyCursor + 1);
                cliInput.value = historyCursor === cmdHistory.length ? "" : cmdHistory[historyCursor];
            } else if (event.key === "Tab") {
                event.preventDefault();
                const val = cliInput.value.trim().toLowerCase();
                if (!val) return;
                if (val.startsWith("open ")) {
                    const partial = val.slice(5).trim();
                    const matchProj = getVisibleProjects().find((p) => p.id.startsWith(partial));
                    if (matchProj) cliInput.value = `open ${matchProj.id}`;
                    return;
                }
                const matchCmd = CLI_COMMANDS.find((c) => c.startsWith(val));
                if (matchCmd) cliInput.value = matchCmd;
            }
        });

        cliForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const rawOriginal = cliInput.value.trim();
            const raw = rawOriginal.toLowerCase();
            if (!raw) return;

            cmdHistory.push(rawOriginal);
            historyCursor = cmdHistory.length;

            if (raw.startsWith("open ")) {
                const target = raw.slice(5).trim();
                const match = getVisibleProjects().find(
                    (p) => p.id === target || p.id.includes(target) || p.title[currentLang].toLowerCase().includes(target)
                );
                if (match) {
                    renderCliLines([
                        { type: "cmd", text: `$ ${rawOriginal}` },
                        {
                            type: "muted",
                            text: currentLang === "id"
                                ? `Membuka detail proyek: ${match.title[currentLang]}...`
                                : `Opening project details: ${match.title[currentLang]}...`
                        }
                    ]);
                    openProjectModal(match.id, cliInput);
                } else {
                    renderCliLines([
                        { type: "cmd", text: `$ ${rawOriginal}` },
                        {
                            type: "warn",
                            text: currentLang === "id"
                                ? `Proyek '${target}' tidak ditemukan. Jalankan 'projects' untuk melihat daftar ID.`
                                : `Project '${target}' not found. Run 'projects' to list available IDs.`
                        }
                    ]);
                }
                cliInput.value = "";
                return;
            }

            if (raw === "theme dark" || raw === "theme light") {
                const targetTheme = raw.split(" ")[1];
                setThemeWithSuppression(targetTheme);
                renderCliLines([
                    { type: "cmd", text: `$ ${rawOriginal}` },
                    {
                        type: "muted",
                        text: currentLang === "id"
                            ? `Tema diubah ke mode ${targetTheme}.`
                            : `Theme switched to ${targetTheme} mode.`
                    }
                ]);
                cliInput.value = "";
                return;
            }

            if (raw === "lang id" || raw === "lang en") {
                const targetLang = raw.split(" ")[1];
                applyLanguage(targetLang);
                renderCliLines([
                    { type: "cmd", text: `$ ${rawOriginal}` },
                    {
                        type: "muted",
                        text: targetLang === "id"
                            ? "Bahasa diubah ke Indonesia (ID)."
                            : "Language switched to English (EN)."
                    }
                ]);
                cliInput.value = "";
                return;
            }

            const aliasMap = {
                "aws": "cert",
                "aws --verify": "cert",
                "aws-cert": "cert",
                "stack --all": "stack",
                "skills": "stack",
                "ls ./projects": "projects",
                "project": "projects",
                "resume": "cat resume"
            };
            const normalized = aliasMap[raw] || raw;

            if (normalized === "clear") {
                renderCliCommand("clear");
            } else if (getCliLines(normalized)) {
                renderCliCommand(normalized);
            } else {
                const suggestion = findClosestCommand(raw);
                const msg = suggestion
                    ? (currentLang === "id"
                        ? `command not found: '${rawOriginal}'. Mungkin maksud Anda '${suggestion}'? (ketik 'help')`
                        : `command not found: '${rawOriginal}'. Did you mean '${suggestion}'? (type 'help')`)
                    : (currentLang === "id"
                        ? `command not found: '${rawOriginal}'. Ketik 'help' untuk melihat daftar perintah.`
                        : `command not found: '${rawOriginal}'. Type 'help' to see available commands.`);
                renderCliLines([
                    { type: "cmd", text: `$ ${rawOriginal}` },
                    { type: "warn", text: msg }
                ]);
                cliPresets.forEach((btn) => {
                    btn.classList.remove("active");
                    btn.setAttribute("aria-pressed", "false");
                });
            }

            cliInput.value = "";
        });
    }

    // =========================================================================
    // 8. COPY AWS VALIDATION ID (better-ui icon cross-fade)
    // =========================================================================
    const copyBtn = document.getElementById("copy-cert-id");
    const certIdEl = document.getElementById("aws-validation-id");
    let copyTimer = null;

    if (copyBtn && certIdEl) {
        copyBtn.addEventListener("click", async () => {
            const text = certIdEl.textContent.trim();
            try {
                await navigator.clipboard.writeText(text);
            } catch (err) {
                const tmp = document.createElement("textarea");
                tmp.value = text;
                tmp.setAttribute("readonly", "");
                tmp.style.position = "absolute";
                tmp.style.left = "-9999px";
                document.body.append(tmp);
                tmp.select();
                document.execCommand("copy");
                tmp.remove();
            }

            const labelEl = copyBtn.querySelector(".copy-label");
            copyBtn.classList.add("is-copied");
            if (labelEl) {
                labelEl.textContent = I18N[currentLang]["cert.copied"];
            }

            clearTimeout(copyTimer);
            copyTimer = setTimeout(() => {
                copyBtn.classList.remove("is-copied");
                if (labelEl) {
                    labelEl.textContent = I18N[currentLang]["cert.copy"];
                }
            }, 2000);
        });
    }

    // =========================================================================
    // 9. MOBILE NAVIGATION DRAWER
    // =========================================================================
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileClose = document.getElementById("mobile-menu-close");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerBackdrop = document.getElementById("drawer-backdrop");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    function setDrawerOpen(isOpen, restoreFocus = true) {
        if (!mobileDrawer || !drawerBackdrop || !mobileToggle) return;
        mobileDrawer.classList.toggle("is-open", isOpen);
        mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        drawerBackdrop.hidden = !isOpen;
        document.body.style.overflow = isOpen ? "hidden" : "";

        if (isOpen && mobileClose) {
            mobileClose.focus();
        } else if (!isOpen && restoreFocus) {
            mobileToggle.focus({ preventScroll: true });
        }
    }

    if (mobileToggle) mobileToggle.addEventListener("click", () => setDrawerOpen(true));
    if (mobileClose) mobileClose.addEventListener("click", () => setDrawerOpen(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
    drawerLinks.forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false, false));
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
            setDrawerOpen(false);
        }
    });

    // =========================================================================
    // 10. CURSOR SPOTLIGHT (Hover-capable fine pointers, reduced-motion safe)
    // =========================================================================
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion.matches) {
        document.addEventListener(
            "pointermove",
            (event) => {
                const card = event.target.closest(".surface-card");
                if (!card) return;
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
                card.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
            },
            { passive: true }
        );
    }

    // =========================================================================
    // 10. NAVBAR PIPELINE PROGRESS, SCROLL-DRAWN TIMELINE, SMOOTH SCROLL & REVEAL
    // =========================================================================
    const scrollProgressEl = document.getElementById("scroll-progress");
    const pipelineNodes = Array.from(document.querySelectorAll(".pipeline-node"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const pipelineSections = pipelineNodes
        .map((node) => ({
            id: node.getAttribute("data-target"),
            node,
            section: document.getElementById(node.getAttribute("data-target"))
        }))
        .filter((item) => item.section);

    const timelineList = document.getElementById("experience-timeline");
    const timelineTrackBg = document.getElementById("timeline-track-bg");
    const timelineTrackFill = document.getElementById("timeline-track-fill");
    const timelineItems = Array.from(document.querySelectorAll("#experience-timeline .timeline-item"));
    let timelineStartOffset = 0;
    let timelineSpanPx = 0;

    function measureTimelineTrack() {
        if (!timelineList || !timelineTrackBg || timelineItems.length === 0) return;
        const firstNode = timelineItems[0].querySelector(".timeline-node");
        const lastNode = timelineItems[timelineItems.length - 1].querySelector(".timeline-node");
        if (!firstNode || !lastNode) return;

        const listRect = timelineList.getBoundingClientRect();
        const firstRect = firstNode.getBoundingClientRect();
        const lastRect = lastNode.getBoundingClientRect();

        timelineStartOffset = firstRect.top - listRect.top + firstRect.height / 2;
        const endOffset = lastRect.top - listRect.top + lastRect.height / 2;
        timelineSpanPx = Math.max(0, endOffset - timelineStartOffset);

        timelineTrackBg.style.top = `${timelineStartOffset}px`;
        timelineTrackBg.style.height = `${timelineSpanPx}px`;
    }

    function updateExperienceTimeline() {
        if (!timelineList || timelineItems.length === 0) return;

        if (prefersReducedMotion.matches) {
            if (timelineTrackFill) {
                timelineTrackFill.style.setProperty("--timeline-progress", "1");
            }
            timelineItems.forEach((item) => {
                const node = item.querySelector(".timeline-node");
                const card = item.querySelector(".timeline-card");
                if (node) node.classList.add("is-lit");
                if (card) card.classList.add("is-card-visible");
            });
            return;
        }

        const listRect = timelineList.getBoundingClientRect();
        const triggerViewportY = window.innerHeight * 0.72;
        const trackTopViewport = listRect.top + timelineStartOffset;
        const drawnPx = triggerViewportY - trackTopViewport;
        const ratio = timelineSpanPx > 0 ? Math.min(1, Math.max(0, drawnPx / timelineSpanPx)) : (drawnPx >= 0 ? 1 : 0);

        if (timelineTrackFill) {
            timelineTrackFill.style.setProperty("--timeline-progress", ratio.toFixed(4));
        }

        timelineItems.forEach((item) => {
            const node = item.querySelector(".timeline-node");
            const card = item.querySelector(".timeline-card");
            if (!node) return;
            const nodeCenterViewport = node.getBoundingClientRect().top + node.offsetHeight / 2;
            const reached = nodeCenterViewport <= triggerViewportY + 12;
            node.classList.toggle("is-lit", reached);
            if (card && reached) {
                card.classList.add("is-card-visible");
            }
        });
    }

    function updateNavbarPipeline() {
        if (pipelineSections.length === 0) return;
        const doc = document.documentElement;
        const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
        const y = window.scrollY;
        const offset = 150;

        // Build monotonic anchor scroll positions for each section
        const anchors = pipelineSections.map((item, idx) => {
            if (idx === pipelineSections.length - 1) {
                return Math.min(maxScroll, Math.max(0, item.section.offsetTop - offset));
            }
            return Math.max(0, item.section.offsetTop - offset);
        });

        let activeIndex = -1;
        let fillRatio = 0;
        const n = anchors.length;

        if (y >= maxScroll - 8 && maxScroll > 0) {
            activeIndex = n - 1;
            fillRatio = 1;
        } else if (y < anchors[0]) {
            activeIndex = -1;
            fillRatio = 0;
        } else {
            for (let i = 0; i < n; i++) {
                const start = anchors[i];
                const end = i < n - 1 ? anchors[i + 1] : Math.max(start + 1, maxScroll);
                if (y >= start && (i === n - 1 || y < end)) {
                    activeIndex = i;
                    if (n > 1) {
                        const local = end > start ? Math.min(1, Math.max(0, (y - start) / (end - start))) : 0;
                        fillRatio = i === n - 1 ? 1 : (i + local) / (n - 1);
                    } else {
                        fillRatio = 1;
                    }
                    break;
                }
            }
        }

        if (scrollProgressEl) {
            scrollProgressEl.style.setProperty("--scroll-progress", Math.min(1, Math.max(0, fillRatio)).toFixed(4));
        }

        pipelineSections.forEach((item, idx) => {
            const isPassed = activeIndex > idx;
            const isActive = activeIndex === idx;
            const isUpcoming = activeIndex < idx;

            item.node.classList.toggle("is-passed", isPassed);
            item.node.classList.toggle("is-active", isActive);
            item.node.classList.toggle("is-upcoming", isUpcoming);
            item.node.setAttribute("aria-current", isActive ? "true" : "false");

            navLinks.forEach((link) => {
                if (link.getAttribute("href") === `#${item.id}`) {
                    link.classList.toggle("is-active", isActive);
                }
            });
        });
    }

    function smoothScrollToTarget(targetEl) {
        const navOffset = 98;
        const targetY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - navOffset);

        if (prefersReducedMotion.matches) {
            window.scrollTo({ top: targetY, behavior: "instant" });
            return;
        }

        const startY = window.scrollY;
        const distance = targetY - startY;
        if (Math.abs(distance) < 2) return;

        const duration = Math.min(620, Math.max(320, Math.abs(distance) * 0.25));
        const startTime = performance.now();
        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            window.scrollTo({ top: startY + distance * easeOutQuart(progress), behavior: "instant" });
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }

        requestAnimationFrame(step);
    }

    pipelineNodes.forEach((node) => {
        node.addEventListener("click", () => {
            const id = node.getAttribute("data-target");
            const target = id ? document.getElementById(id) : null;
            if (!target) return;
            smoothScrollToTarget(target);
            if (history.replaceState) {
                history.replaceState(null, "", `#${id}`);
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#" || href.startsWith("#TODO")) {
                if (href && href.startsWith("#TODO")) {
                    event.preventDefault();
                }
                return;
            }
            const target = document.querySelector(href);
            if (!target) return;
            event.preventDefault();
            smoothScrollToTarget(target);
            if (history.replaceState) {
                history.replaceState(null, "", href);
            }
        });
    });

    let scrollTicking = false;
    const onScrollOrResize = () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(() => {
                scrollTicking = false;
                updateNavbarPipeline();
                updateExperienceTimeline();
            });
        }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", () => {
        measureTimelineTrack();
        onScrollOrResize();
    });

    const revealTargets = document.querySelectorAll(
        ".cli-panel, .section-header, .about-card, .about-stat-card, .stack-card, .cert-card, .contact-banner"
    );

    revealTargets.forEach((el) => el.classList.add("reveal-item"));

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                let batchIndex = 0;
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const delayMs = prefersReducedMotion.matches ? 0 : Math.min(batchIndex, 5) * 80;
                    batchIndex += 1;

                    el.style.setProperty("--reveal-delay", `${delayMs}ms`);
                    el.classList.remove("is-pending");
                    el.classList.add("is-revealed");

                    setTimeout(() => {
                        el.classList.add("is-settled");
                    }, delayMs + 520);

                    observer.unobserve(el);
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        );

        revealTargets.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.92) {
                el.classList.add("is-pending");
                revealObserver.observe(el);
            } else {
                el.classList.add("is-revealed", "is-settled");
            }
        });
    } else {
        revealTargets.forEach((el) => el.classList.add("is-revealed", "is-settled"));
    }

    window.addEventListener("load", () => {
        measureTimelineTrack();
        updateNavbarPipeline();
        updateExperienceTimeline();
    });

    // Expose clean API for interactive isometric figures (iso-figures.js)
    window.__PORTFOLIO_API__ = {
        getVisibleProjects,
        getCurrentLang: () => currentLang,
        getCurrentFilter: () => currentFilter,
        t: (key) => (I18N[currentLang] && I18N[currentLang][key]) || key,
        getStatusBadgeClass,
        openProjectModal,
        filterAndScrollToProjects: (filterTag) => {
            renderProjects(filterTag, true);
            const projectsSection = document.getElementById("projects");
            if (projectsSection) {
                smoothScrollToTarget(projectsSection);
            }
        }
    };

    // Initialize default language, projects, CLI, pipeline progress & timeline
    let initialLang = "id";
    try {
        const storedLang = localStorage.getItem("fawwaz-lang");
        if (storedLang === "en" || storedLang === "id") initialLang = storedLang;
    } catch (e) {}
    applyLanguage(initialLang);
    measureTimelineTrack();
    updateNavbarPipeline();
    updateExperienceTimeline();
});
