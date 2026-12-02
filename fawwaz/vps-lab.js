(() => {
    "use strict";

    const I18N_CS = {
        id: {
            skip: "Lewati ke konten utama",
            "nav.back": "Kembali ke Portofolio",
            "hero.title": "Merancang, Mengamankan, dan Mengoptimalkan Infrastruktur 12 Container di VPS 2 Core / 2 GB RAM",
            "hero.lead": "Di proyek ini saya membangun seluruh alur infrastruktur produksi dari nol di atas satu VPS Linux dengan sumber daya terbatas (2 vCPU, 2 GiB RAM): mulai dari Nginx Reverse Proxy dengan TLS Let's Encrypt otomatis, hardening firewall UFW & Fail2ban, isolasi jaringan 3 aplikasi multi-runtime (Laravel, Node.js, Go) beserta 3 database + Redis LRU, simulasi bencana backup-restore, hingga stack observability penuh (Prometheus, Grafana, cAdvisor, Node Exporter).",
            "hero.masteryLabel": "MENGAPA PROYEK INI MENUNJUKKAN KEMAMPUAN NYATA",
            "hero.masteryText": "Menjalankan 12 container (termasuk MySQL 8, MongoDB 7, PostgreSQL 16, Redis, Prometheus, dan Grafana) di server ber-RAM besar itu mudah. Tantangan sebenarnya muncul ketika total kapasitas RAM hanya 2 GiB: setiap megabyte buffer database, interval scrape metrics, socket containerd pada cAdvisor, hingga isolasi DNS internal harus dihitung dan diuji langsung agar sistem tetap stabil tanpa OOM killer — dan hasilnya seluruh stack berjalan nyaman dengan pemakaian RAM hanya ~806 MiB (42%).",
            "kpi.containers": "Berjalan bersamaan stabil",
            "kpi.ram": "RAM terpakai (42%, 1.1 GiB bebas)",
            "kpi.networks": "Isolasi internal: true ketat",
            "kpi.dr": "Backup & Restore 3 DB + Redis teruji",
            "nav.ch0": "00 / Arsitektur",
            "nav.ch1": "01 / Edge & TLS",
            "nav.ch2": "02 / Hardening Host",
            "nav.ch3": "03 / Isolasi DB & Redis",
            "nav.ch4": "04 / Backup & Restore",
            "nav.ch5": "05 / Observability & Tuning",
            "ch0.title": "Peta Arsitektur & Batas Isolasi Jaringan",
            "ch0.desc": "Hanya Nginx yang mengekspos port 80 & 443 ke internet. Setiap aplikasi hanya bisa berbicara dengan database miliknya masing-masing melalui Docker network internal: true yang tidak memiliki rute keluar maupun akses lintas container.",
            "ch1.title": "Nginx Reverse Proxy Default-Deny & Otomasi SSL Let's Encrypt",
            "ch1.desc": "Saya mengonfigurasi Nginx 1.27 Alpine sebagai satu-satunya pintu masuk HTTP/2 & TLSv1.2/1.3 untuk 4 subdomain (laravel, node, go, grafana). Koneksi langsung ke IP VPS atau domain tak dikenal langsung diputus dengan kode 444 dan ssl_reject_handshake on agar bot pemindai tidak mendapatkan respons.",
            "ch1.b1": "HTTP pada port 80 hanya mengizinkan path /.well-known/acme-challenge/ untuk verifikasi Certbot; seluruh request lain langsung di-redirect 301 ke HTTPS.",
            "ch1.b2": "Meneruskan header identitas asli (Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto) serta WebSocket upgrade header khusus untuk Grafana Live.",
            "ch1.b3": "Container certbot ditempatkan di profiles: [\"tools\"] sehingga tidak memakan RAM harian, hanya dipanggil saat penerbitan dan simulasi perpanjangan otomatis (--dry-run).",
            "ch2.title": "Firewall UFW Ketat & Proteksi Brute-Force Fail2ban",
            "ch2.desc": "Server publik langsung menjadi target pemindaian bot begitu online. Saya menerapkan kebijakan UFW default deny incoming yang hanya membuka port 22, 80, dan 443, memvalidasi sshd (-t) dengan otentikasi public-key, serta mengaktifkan Fail2ban yang terhubung ke systemd journal.",
            "ch3.title": "Isolasi 5 Network Internal & Redis LRU Berpassword",
            "ch3.desc": "Masing-masing dari tiga stack backend — Go + PostgreSQL 16, Laravel + MySQL 8, dan Node.js + MongoDB 7 + Redis 7 — diikat pada bridge internal: true terpisah (go-db, laravel-db, node-db, node-cache) plus monitoring internal. Artinya apabila proxy atau app lain disusupi, attacker tetap tidak bisa menjangkau engine database lain.",
            "ch4.title": "Simulasi Bencana Nyata: Drop Database/Table & Restore Gzip",
            "ch4.desc": "Backup yang tidak pernah diuji restore sama saja dengan tidak punya backup. Saya mengeksekusi backup terkompresi untuk PostgreSQL (pg_dump), MySQL (mysqldump --single-transaction), MongoDB (mongodump --archive --gzip), dan Redis (.rdb AOF), lalu sengaja melakukan DROP TABLE dan db.dropDatabase() untuk memverifikasi proses pemulihan kembali utuh.",
            "ch5.title": "Menaklukkan Budget 2 GiB RAM, Error cAdvisor & Telemetry Grafana",
            "ch5.desc": "Bagian paling menantang: membuat 12 container termasuk 3 database berat dan monitoring stack berjalan harmonis pada VPS 2 vCPU / 2 GiB RAM. Saya menerapkan batas keras mem_limit di Docker Compose, memangkas buffer engine database, memperlonggar interval Prometheus menjadi 30s (retensi 7 hari), serta memperbaiki error cAdvisor dengan mengarahkannya ke socket containerd namespace moby.",
            "tbl.service": "Layanan",
            "tbl.cap": "Batas mem_limit",
            "tbl.actual": "Aktual (docker stats)",
            "tbl.tuning": "Konfigurasi Optimasi",
            "t.nginx": "HTTP/2, drop 444 host asing",
            "t.go": "Binary terkompilasi net/http super ringan",
            "t.node": "init: true, cache Redis + graceful fallback",
            "t.laravel": "APP_DEBUG=false, bridge internal MySQL",
            "t.redis": "maxmemory 64mb, allkeys-lru, AOF + auth",
            "t.pg": "Alpine image, healthcheck pg_isready",
            "t.mysql": "innodb-buffer-pool 128M, perf_schema OFF, max_conn 30",
            "t.mongo": "Batas wiredTigerCacheSizeGB 0.25",
            "t.prom": "scrape_interval 30s, retensi TSDB 7 hari",
            "t.grafana": "Signup OFF, HTTPS + WebSocket lewat Nginx",
            "t.cadvisor": "housekeeping 30s, socket containerd moby",
            "t.nodeexp": "Read-only rootfs metrik host",
            "fig.zoom": "Klik gambar untuk layar penuh",
            "fig.1": "Seluruh container aplikasi dan Nginx Proxy tetap aktif melayani respons HTTP/2 200 melalui HTTPS setelah proses hardening diterapkan.",
            "fig.2": "Simulasi perpanjangan otomatis sertifikat TLS multi-domain wac-apps (fullchain.pem) berjalan sukses tanpa downtime layanan.",
            "fig.3": "Semua port internal database (5432, 3306, 27017, 6379) dan exporter tertutup rapat dari luar; hanya port 22, 80, dan 443/tcp (IPv4/IPv6) yang diizinkan.",
            "fig.4": "Fail2ban membaca log sshd secara real-time dan terbukti langsung memblokir IP penyerang nyata (Banned IP list: 195.178.110.217).",
            "fig.5": "Perintah getent hosts postgres dari container nginx-proxy tidak menghasilkan apa-apa, sedangkan dari app-go me-resolve tepat ke IP internal 172.22.0.2.",
            "fig.6": "Pengujian endpoint /api/items lewat HTTPS memperlihatkan permintaan pertama status \"cache\":\"miss\" lalu permintaan kedua seketika berubah menjadi \"cache\":\"hit\", lengkap dengan proteksi requirepass & graceful fallback saat cache/DB dimatikan.",
            "fig.7": "Terlihat arsip backup harian (godb-*.sql.gz, laraveldb-*.sql.gz, nodedb-*.archive.gz, redis-*.rdb) di ~/backups serta proses DROP TABLE catatan hingga data kembali terbaca utuh setelah restore.",
            "fig.8": "Ke-12 container berjalan bersamaan di bawah batas mem_limit ketat; total pemakaian host (free -h) hanya 806 MiB dari 1.9 GiB dengan 1.1 GiB RAM tersedia.",
            "fig.9": "Terlihat jelas metrik real-time VPS: 2 CPU Cores, RAM Total 2 GiB (42.0% used), CPU Busy 6.3%, System Load 8.5%, dan Uptime 3.4 minggu melalui URL HTTPS berautentikasi.",
            "fig.10": "Metrik CPU dan memori per-container berhasil terbaca mulus di Grafana setelah menyelesaikan error kompatibilitas overlayfs/containerd pada cAdvisor.",
            "cta.title": "Artikel Teknis Lengkap & Kode Konfigurasi",
            "cta.desc": "Seluruh perjalanan lab dan catatan pemecahan masalahnya juga saya dokumentasikan dalam 3 seri artikel LinkedIn dan file docker-compose.yml / nginx.conf yang terbuka di GitHub.",
            "cta.repo": "Lihat Repository GitHub",
            "art.1": "Nginx Reverse Proxy, Certbot TLS & Host Hardening",
            "art.2": "Isolasi DB, Redis Caching & Uji Backup-Restore",
            "art.3": "Prometheus, Grafana, cAdvisor & Optimasi VPS 2GB"
        },
        en: {
            skip: "Skip to main content",
            "nav.back": "Back to Portfolio",
            "hero.title": "Architecting, Hardening & Tuning a 12-Container Infrastructure on a 2 vCPU / 2 GB RAM VPS",
            "hero.lead": "In this project I engineered a full production-style Linux VPS stack from scratch under strict hardware limits (2 vCPU, 2 GiB RAM): automated Let's Encrypt TLS behind an Nginx Reverse Proxy, UFW & Fail2ban host hardening, internal network isolation across 3 app runtimes (Laravel, Node.js, Go), 3 database engines + Redis LRU, disaster recovery restore drills, and full Prometheus + Grafana + cAdvisor observability.",
            "hero.masteryLabel": "WHY THIS LAB PROVES REAL INFRASTRUCTURE PROFICIENCY",
            "hero.masteryText": "Running 12 containers (including MySQL 8, MongoDB 7, PostgreSQL 16, Redis, Prometheus, and Grafana) on an oversized cloud box is easy. Keeping all 12 healthy inside a 2 GiB RAM envelope requires calculating every database buffer, tightening Docker mem_limit caps, tuning Prometheus scrape intervals, solving cAdvisor containerd namespace errors, and proving strict internal: true network boundaries — keeping live host memory usage at just ~806 MiB (42%) with 1.1 GiB free.",
            "kpi.containers": "Running concurrently & healthy",
            "kpi.ram": "RAM used (42%, 1.1 GiB available)",
            "kpi.networks": "Strict internal: true isolation",
            "kpi.dr": "3 DBs + Redis backup & restore verified",
            "nav.ch0": "00 / Architecture",
            "nav.ch1": "01 / Edge & TLS",
            "nav.ch2": "02 / Host Hardening",
            "nav.ch3": "03 / DB Isolation & Redis",
            "nav.ch4": "04 / Backup & Restore",
            "nav.ch5": "05 / Observability & Tuning",
            "ch0.title": "Multi-Tier Architecture & Network Isolation Boundaries",
            "ch0.desc": "Only Nginx exposes ports 80 and 443 publicly. Every application speaks exclusively to its own datastore across internal: true Docker networks that have zero external routes and block cross-service lookups.",
            "ch1.title": "Default-Deny Nginx Reverse Proxy & Automated Certbot TLS",
            "ch1.desc": "Configured Nginx 1.27 Alpine as the sole HTTP/2 & TLSv1.2/1.3 gateway for four subdomains (laravel, node, go, grafana). Requests targeting the raw VPS IP or unknown hostnames are immediately terminated via return 444 and ssl_reject_handshake on.",
            "ch1.b1": "Port 80 strictly allows /.well-known/acme-challenge/ for Let's Encrypt webroot challenges while issuing a 301 permanent redirect to HTTPS for all other traffic.",
            "ch1.b2": "Forwards trusted proxy headers (Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto) plus WebSocket Upgrade headers for Grafana Live streams.",
            "ch1.b3": "Placed certbot under profiles: [\"tools\"] so it consumes zero background RAM and spins up ephemerally for renewals (--dry-run verified).",
            "ch2.title": "Strict UFW Firewall & Fail2ban Intrusion Prevention",
            "ch2.desc": "Public VPS nodes face automated bot scans within minutes. I enforced a default-deny UFW policy allowing only 22, 80, and 443/tcp, verified SSH public-key hardening via sshd -t, and deployed Fail2ban reading sshd events directly from systemd journal.",
            "ch3.title": "5 Internal Networks & Password-Protected Redis LRU",
            "ch3.desc": "Each backend runtime — Go + PostgreSQL 16, Laravel + MySQL 8, and Node.js + MongoDB 7 + Redis 7 — is isolated inside its own internal: true Docker bridge (go-db, laravel-db, node-db, node-cache) alongside the monitoring network. Even if one container is compromised, cross-database lateral reach is blocked at the bridge layer.",
            "ch4.title": "Disaster Recovery Drills: Dropping Live Tables & Restoring Gzip Archives",
            "ch4.desc": "Backups are only trustworthy once restored under failure conditions. I captured compressed backups across PostgreSQL (pg_dump), MySQL (mysqldump --single-transaction), MongoDB (mongodump --archive --gzip), and Redis (.rdb AOF), then deliberately ran DROP TABLE and db.dropDatabase() to validate full restoration.",
            "ch5.title": "2 GiB RAM Budget Engineering, cAdvisor Fix & Grafana Telemetry",
            "ch5.desc": "Keeping 12 stateful & observability containers stable on 2 vCPU / 2 GiB RAM required engine-level memory caps, a 30s Prometheus scrape interval (7d TSDB retention), and resolving a cAdvisor overlayfs/containerd metric error by explicitly binding --containerd=/run/containerd/containerd.sock and --containerd-namespace=moby.",
            "tbl.service": "Service",
            "tbl.cap": "mem_limit Cap",
            "tbl.actual": "Live (docker stats)",
            "tbl.tuning": "Optimization Applied",
            "t.nginx": "HTTP/2, 444 drop unknown hosts",
            "t.go": "Compiled Go net/http binary (~5 MiB)",
            "t.node": "init: true, Redis cache + graceful fallback",
            "t.laravel": "APP_DEBUG=false, internal MySQL bridge",
            "t.redis": "maxmemory 64mb, allkeys-lru, AOF + requirepass",
            "t.pg": "Alpine build, pg_isready healthcheck",
            "t.mysql": "innodb-buffer-pool 128M, perf_schema OFF, max_conn 30",
            "t.mongo": "WiredTiger cache capped at 0.25 GB",
            "t.prom": "scrape_interval 30s, 7d TSDB retention",
            "t.grafana": "Signup disabled, HTTPS + WebSocket proxy",
            "t.cadvisor": "housekeeping 30s, containerd moby namespace",
            "t.nodeexp": "Read-only host telemetry exporter",
            "fig.zoom": "Click image to open full screen",
            "fig.1": "All application containers and Nginx Proxy stay up and serve HTTP/2 200 over HTTPS after host hardening.",
            "fig.2": "Automated TLS renewal dry-run for the multi-domain wac-apps certificate passes cleanly with zero service downtime.",
            "fig.3": "All database ports (5432, 3306, 27017, 6379) and exporters are blocked externally; only 22, 80, and 443/tcp (IPv4/IPv6) remain open.",
            "fig.4": "Fail2ban actively tails the sshd journal and automatically bans real brute-force scanners (Banned IP: 195.178.110.217).",
            "fig.5": "DNS resolution via getent hosts postgres returns empty inside nginx-proxy while resolving cleanly to 172.22.0.2 inside app-go.",
            "fig.6": "Live HTTPS calls to /api/items demonstrate first-hit cache MISS followed immediately by cache HIT backed by auth-enforced Redis LRU and fallback.",
            "fig.7": "Daily archives (godb-*.sql.gz, laraveldb-*.sql.gz, nodedb-*.archive.gz, redis-*.rdb) plus live DROP TABLE and full verified SQL restore.",
            "fig.8": "All 12 containers stay well below their explicit mem_limit caps; free -h reports just 806 MiB / 1.9 GiB used with 1.1 GiB available.",
            "fig.9": "Live Node Exporter telemetry via authenticated HTTPS Grafana: 2 CPU cores, 42.0% of 2 GiB RAM used, 6.3% CPU busy, 3.4 weeks uptime.",
            "fig.10": "Per-container cAdvisor CPU & memory telemetry streaming smoothly in Grafana after applying the containerd moby namespace flags.",
            "cta.title": "Full Write-up Series & Infrastructure Code",
            "cta.desc": "Every implementation detail and troubleshooting step is documented across a 3-part LinkedIn article series alongside docker-compose.yml and nginx/default.conf on GitHub.",
            "cta.repo": "View GitHub Repository",
            "art.1": "Nginx Reverse Proxy, Certbot TLS & Host Hardening",
            "art.2": "DB Isolation, Redis Caching & Backup-Restore Drills",
            "art.3": "Prometheus, Grafana, cAdvisor & 2GB VPS Tuning"
        }
    };

    const FIGURES = [
        { src: "images/vps-lab/01-nginx-https-up.jpeg", tag: "PROOF 01 · EDGE HTTP/2 200", key: "fig.1" },
        { src: "images/vps-lab/02-certbot-renewal.jpeg", tag: "PROOF 02 · CERTBOT AUTO-RENEWAL", key: "fig.2" },
        { src: "images/vps-lab/03-ufw-firewall.jpeg", tag: "PROOF 03 · UFW STATUS VERBOSE", key: "fig.3" },
        { src: "images/vps-lab/04-fail2ban-jail.jpeg", tag: "PROOF 04 · FAIL2BAN SSHD JAIL", key: "fig.4" },
        { src: "images/vps-lab/05-network-isolation.jpeg", tag: "PROOF 05 · NETWORK ISOLATION", key: "fig.5" },
        { src: "images/vps-lab/06-redis-cache.jpeg", tag: "PROOF 06 · REDIS CACHE MISS -> HIT", key: "fig.6" },
        { src: "images/vps-lab/07-backup-restore.jpeg", tag: "PROOF 07 · BACKUP & RESTORE DRILL", key: "fig.7" },
        { src: "images/vps-lab/08-docker-stats-12c.jpeg", tag: "PROOF 08 · DOCKER STATS (12 CONTAINERS)", key: "fig.8" },
        { src: "images/vps-lab/09-grafana-node-exporter.jpeg", tag: "PROOF 09 · GRAFANA NODE EXPORTER", key: "fig.9" },
        { src: "images/vps-lab/10-grafana-cadvisor.jpeg", tag: "PROOF 10 · GRAFANA CADVISOR", key: "fig.10" }
    ];

    const ARCH = {
        width: 780,
        height: 368,
        zones: [
            { x: 14, y: 12, w: 752, h: 96, label: { id: "EDGE & HOST HARDENING (PUBLIC PORTS: 22, 80, 443 ONLY)", en: "EDGE & HOST HARDENING (PUBLIC PORTS: 22, 80, 443 ONLY)" } },
            { x: 14, y: 124, w: 752, h: 100, label: { id: "APPLICATION & VISUALIZATION LAYER (*-proxy BRIDGES)", en: "APPLICATION & VISUALIZATION LAYER (*-proxy BRIDGES)" } },
            { x: 14, y: 240, w: 752, h: 116, isolated: true, label: { id: "ISOLATED BACKEND & OBSERVABILITY TIER (internal: true — NO PUBLIC ACCESS)", en: "ISOLATED BACKEND & OBSERVABILITY TIER (internal: true — NO PUBLIC ACCESS)" } }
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
            { id: "edge-fw", x: 34, y: 38, w: 196, h: 56, label: "UFW + Fail2ban", sub: "22 / 80 / 443 · SSH Key", tooltip: { id: "Firewall memblokir port selain 22/80/443; Fail2ban mem-ban IP brute-force SSH dari systemd journal.", en: "Firewall denies everything outside 22/80/443 while Fail2ban bans SSH brute-force IPs via systemd journal." } },
            { id: "nginx", x: 282, y: 38, w: 220, h: 56, label: "Nginx Reverse Proxy", sub: "TLS 1.3 · 301 · 444 Drop (64m)", tooltip: { id: "Gerbang tunggal HTTP/2 & TLSv1.3: redirect 301 ke HTTPS, putus IP asing (444 / ssl_reject_handshake), routing 4 subdomain.", en: "Single HTTP/2 & TLSv1.3 gateway: 301 HTTP redirect, drops unknown hosts (444 / ssl_reject_handshake), routes 4 subdomains." } },
            { id: "certbot", x: 554, y: 38, w: 192, h: 56, label: "Certbot Let's Encrypt", sub: "Webroot Renew · tools profile", tooltip: { id: "Container ephemeral menerbitkan & memvalidasi pembaruan sertifikat wac-apps via volume bersama /var/www/certbot.", en: "Ephemeral container issues and verifies multi-domain wac-apps renewals via shared /var/www/certbot webroot." } },
            { id: "app-laravel", x: 34, y: 152, w: 162, h: 56, label: "app-laravel", sub: "PHP 8 · :8001 (256m)", tooltip: { id: "Layanan Laravel production terhubung ke laravel-proxy & laravel-db dengan graceful DB fallback.", en: "Laravel production service bridged to laravel-proxy & laravel-db with graceful DB fallback." } },
            { id: "app-node", x: 214, y: 152, w: 162, h: 56, label: "app-node", sub: "Express · :8002 (192m)", tooltip: { id: "Layanan Node.js dengan init: true untuk SIGTERM rapi, terhubung ke MongoDB (node-db) & Redis LRU (node-cache).", en: "Node.js service with init: true, bridged to MongoDB (node-db) and Redis LRU (node-cache)." } },
            { id: "app-go", x: 394, y: 152, w: 162, h: 56, label: "app-go", sub: "net/http · :8003 (64m)", tooltip: { id: "Binary Go ultra-ringan (~4.97 MiB aktual) melayani /api/health & /api/items dengan backing PostgreSQL 16.", en: "Ultra-light compiled Go service (~4.97 MiB live) backed by PostgreSQL 16 on go-db." } },
            { id: "grafana", x: 574, y: 152, w: 172, h: 56, label: "Grafana OSS", sub: "Auth HTTPS · WS (192m)", tooltip: { id: "Dashboard telemetry HTTPS di grafana.wac.web.id dengan signup dimatikan & dukungan WebSocket Grafana Live.", en: "Authenticated HTTPS Grafana dashboards at grafana.wac.web.id with WebSocket Upgrade support." } },
            { id: "mysql", x: 34, y: 268, w: 162, h: 64, label: "MySQL 8.0", sub: "InnoDB 128M (512m) [laravel-db]", tooltip: { id: "Di laravel-db internal: performance-schema=OFF, max-connections=30, teruji backup mysqldump & drop-table restore.", en: "On internal laravel-db: performance-schema=OFF, max-connections=30, mysqldump drop-table restore verified." } },
            { id: "mongo-redis", x: 214, y: 268, w: 162, h: 64, label: "MongoDB 7 + Redis 7", sub: "WT 0.25G · LRU 64m [internal]", tooltip: { id: "MongoDB (wiredTigerCacheSizeGB 0.25, mongorestore tested) + Redis 7 requirepass & AOF di node-cache internal.", en: "MongoDB (0.25 GB WiredTiger cap, mongorestore verified) + auth-protected Redis 7 LRU (64MB) on internal node-cache." } },
            { id: "postgres", x: 394, y: 268, w: 162, h: 64, label: "PostgreSQL 16", sub: "Alpine · pg_isready (256m)", tooltip: { id: "Terkunci di network internal go-db: hanya app-go dapat resolve port 5432, teruji backup/restore SQL gzip.", en: "Locked inside internal go-db: only app-go resolves port 5432, gzipped SQL backup/restore verified." } },
            { id: "prom-stack", x: 574, y: 268, w: 172, h: 64, label: "Prometheus + Exporters", sub: "Node Exp + cAdvisor (30s)", tooltip: { id: "Prometheus (30s scrape, retensi 7d) mengumpulkan metrik host (Node Exporter 32m) dan container (cAdvisor containerd moby).", en: "Prometheus (30s scrape, 7d retention) collecting Node Exporter host metrics and cAdvisor containerd moby telemetry." } }
        ]
    };

    let lang = document.documentElement.lang === "en" ? "en" : "id";

    function renderArch() {
        const container = document.getElementById("cs-arch-svg");
        const tooltipEl = document.getElementById("cs-arch-tooltip");
        if (!container || !tooltipEl) return;
        container.replaceChildren();

        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", `0 0 ${ARCH.width} ${ARCH.height}`);
        svg.setAttribute("class", "arch-svg");
        svg.setAttribute("role", "img");

        const defs = document.createElementNS(ns, "defs");
        const marker = document.createElementNS(ns, "marker");
        marker.setAttribute("id", "cs-arch-arrow");
        marker.setAttribute("viewBox", "0 0 10 10");
        marker.setAttribute("refX", "8");
        marker.setAttribute("refY", "5");
        marker.setAttribute("markerWidth", "6");
        marker.setAttribute("markerHeight", "6");
        marker.setAttribute("orient", "auto-start-reverse");
        const ap = document.createElementNS(ns, "path");
        ap.setAttribute("d", "M 0 1 L 10 5 L 0 9 z");
        ap.setAttribute("fill", "var(--accent-green)");
        marker.append(ap);
        defs.append(marker);
        svg.append(defs);

        ARCH.zones.forEach((zone) => {
            const zRect = document.createElementNS(ns, "rect");
            zRect.setAttribute("x", String(zone.x));
            zRect.setAttribute("y", String(zone.y));
            zRect.setAttribute("width", String(zone.w));
            zRect.setAttribute("height", String(zone.h));
            zRect.setAttribute("rx", "12");
            zRect.setAttribute("class", zone.isolated ? "arch-zone-rect is-isolated" : "arch-zone-rect");

            const zLbl = document.createElementNS(ns, "text");
            zLbl.setAttribute("x", String(zone.x + 12));
            zLbl.setAttribute("y", String(zone.y + 16));
            zLbl.setAttribute("class", zone.isolated ? "arch-zone-label is-isolated" : "arch-zone-label");
            zLbl.textContent = zone.label[lang];
            svg.append(zRect, zLbl);
        });

        const nodeMap = new Map(ARCH.nodes.map((n) => [n.id, n]));
        ARCH.edges.forEach((edge) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return;
            const ax = a.x + a.w / 2;
            const ay = a.y + a.h / 2;
            const bx = b.x + b.w / 2;
            const by = b.y + b.h / 2;
            let x1 = ax, y1 = ay, x2 = bx, y2 = by;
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
            const line = document.createElementNS(ns, "line");
            line.setAttribute("x1", String(x1));
            line.setAttribute("y1", String(y1));
            line.setAttribute("x2", String(x2));
            line.setAttribute("y2", String(y2));
            line.setAttribute("class", "arch-flow-line");
            line.setAttribute("marker-end", "url(#cs-arch-arrow)");
            svg.append(line);
        });

        const updateTip = (idx) => {
            const node = ARCH.nodes[idx];
            tooltipEl.textContent = `${node.label}: ${node.tooltip[lang]}`;
            svg.querySelectorAll(".arch-node").forEach((g, i) => g.classList.toggle("is-active", i === idx));
        };

        ARCH.nodes.forEach((node, idx) => {
            const g = document.createElementNS(ns, "g");
            g.setAttribute("class", "arch-node");
            g.setAttribute("tabindex", "0");
            g.setAttribute("role", "button");
            g.setAttribute("aria-label", `${node.label} — ${node.tooltip[lang]}`);

            const rect = document.createElementNS(ns, "rect");
            rect.setAttribute("x", String(node.x));
            rect.setAttribute("y", String(node.y));
            rect.setAttribute("width", String(node.w));
            rect.setAttribute("height", String(node.h));
            rect.setAttribute("rx", "10");
            rect.setAttribute("class", "arch-node-box");

            const t = document.createElementNS(ns, "text");
            t.setAttribute("x", String(node.x + node.w / 2));
            t.setAttribute("y", String(node.y + (node.h > 60 ? 26 : 24)));
            t.setAttribute("text-anchor", "middle");
            t.setAttribute("class", "arch-node-title");
            t.textContent = node.label;

            const s = document.createElementNS(ns, "text");
            s.setAttribute("x", String(node.x + node.w / 2));
            s.setAttribute("y", String(node.y + (node.h > 60 ? 44 : 41)));
            s.setAttribute("text-anchor", "middle");
            s.setAttribute("class", "arch-node-sub");
            s.textContent = node.sub;

            g.append(rect, t, s);
            g.addEventListener("mouseenter", () => updateTip(idx));
            g.addEventListener("focus", () => updateTip(idx));
            g.addEventListener("click", () => updateTip(idx));
            svg.append(g);
        });

        container.append(svg);
        updateTip(0);
    }

    function applyLanguage(next) {
        lang = I18N_CS[next] ? next : "id";
        document.documentElement.lang = lang;
        try { localStorage.setItem("fawwaz-lang", lang); } catch (e) {}

        const dict = I18N_CS[lang];
        document.querySelectorAll("[data-cs-i18n]").forEach((el) => {
            const key = el.getAttribute("data-cs-i18n");
            if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll("[data-cs-lang]").forEach((btn) => {
            const active = btn.getAttribute("data-cs-lang") === lang;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        renderArch();
    }

    // Lightbox controls
    const lbEl = document.getElementById("cs-lightbox");
    const lbBackdrop = document.getElementById("cs-lb-backdrop");
    const lbClose = document.getElementById("cs-lb-close");
    const lbPrev = document.getElementById("cs-lb-prev");
    const lbNext = document.getElementById("cs-lb-next");
    const lbImg = document.getElementById("cs-lb-img");
    const lbBadge = document.getElementById("cs-lb-badge");
    const lbCaption = document.getElementById("cs-lb-caption");
    const lbCounter = document.getElementById("cs-lb-counter");
    let lbIndex = 0;
    let lbTrigger = null;

    function renderSlide() {
        const fig = FIGURES[lbIndex];
        if (!fig || !lbImg) return;
        const caption = I18N_CS[lang][fig.key] || "";
        lbImg.src = fig.src;
        lbImg.alt = caption;
        if (lbBadge) lbBadge.textContent = fig.tag;
        if (lbCaption) lbCaption.textContent = caption;
        if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${FIGURES.length}`;
    }

    function openLightbox(idx, trigger) {
        if (!lbEl) return;
        lbIndex = idx;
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
        if (lbTrigger && typeof lbTrigger.focus === "function") {
            lbTrigger.focus({ preventScroll: true });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const themeBtn = document.getElementById("cs-theme-toggle");
        if (themeBtn) {
            themeBtn.addEventListener("click", () => {
                const cur = document.documentElement.getAttribute("data-theme") || "dark";
                const nxt = cur === "dark" ? "light" : "dark";
                document.documentElement.setAttribute("data-theme", nxt);
                try { localStorage.setItem("fawwaz-theme", nxt); } catch (e) {}
            });
        }

        document.querySelectorAll("[data-cs-lang]").forEach((btn) => {
            btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-cs-lang")));
        });

        document.querySelectorAll(".cs-figure-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.getAttribute("data-lb-index")) || 0;
                openLightbox(idx, btn);
            });
        });

        if (lbClose) lbClose.addEventListener("click", closeLightbox);
        if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
        if (lbPrev) {
            lbPrev.addEventListener("click", () => {
                lbIndex = (lbIndex - 1 + FIGURES.length) % FIGURES.length;
                renderSlide();
            });
        }
        if (lbNext) {
            lbNext.addEventListener("click", () => {
                lbIndex = (lbIndex + 1) % FIGURES.length;
                renderSlide();
            });
        }
        if (lbEl) {
            lbEl.addEventListener("keydown", (e) => {
                if (e.key === "Escape") closeLightbox();
                else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    lbIndex = (lbIndex - 1 + FIGURES.length) % FIGURES.length;
                    renderSlide();
                } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    lbIndex = (lbIndex + 1) % FIGURES.length;
                    renderSlide();
                }
            });
        }

        applyLanguage(lang);
    });
})();

