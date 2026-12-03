(() => {
    "use strict";

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 640px)");

    // =========================================================================
    // 1. MEDIA CATALOG (ALL 22 SCREENSHOTS WITH EXACT DIMENSIONS & WEBP+JPEG)
    // =========================================================================
    const PROOFS = [
        // 01: Edge & TLS (0..4)
        {
            id: "edge-certbot-issued",
            group: "edge",
            w: 859, h: 681,
            cmd: "docker compose run --rm certbot certonly --webroot",
            tag: "01 · CERTBOT ISSUED [EMAIL REDACTED]",
            caption: {
                id: "Penerbitan sertifikat SSL Let's Encrypt (wac-apps) berhasil hingga 2027-02-11. Area email pribadi di baris perintah telah ditutup (redacted).",
                en: "Let's Encrypt certificate (wac-apps) issued cleanly until 2027-02-11. Personal email address in the command output has been redacted."
            }
        },
        {
            id: "edge-certbot-certs",
            group: "edge",
            w: 801, h: 282,
            cmd: "docker compose run --rm certbot certificates",
            tag: "02 · CERTBOT CERTIFICATES",
            caption: {
                id: "Verifikasi sertifikat ECDSA wac-apps aktif untuk laravel.wac.web.id, go.wac.web.id, dan node.wac.web.id (berlaku 89 hari).",
                en: "Verification of active ECDSA certificate wac-apps covering laravel, go, and node subdomains (valid 89 days)."
            }
        },
        {
            id: "edge-certbot-renew-dryrun",
            group: "edge",
            w: 804, h: 269,
            cmd: "docker compose run --rm certbot renew --dry-run",
            tag: "03 · AUTO-RENEWAL DRY-RUN",
            caption: {
                id: "Simulasi perpanjangan otomatis sertifikat wac-apps lewat container Certbot berhasil tanpa error.",
                en: "Simulated auto-renewal test (--dry-run) for wac-apps passed cleanly via ephemeral Certbot container."
            }
        },
        {
            id: "edge-nginx-301-redirect",
            group: "edge",
            w: 818, h: 588,
            cmd: "curl -I http://go.wac.web.id",
            tag: "04 · NGINX 301 HTTPS REDIRECT",
            caption: {
                id: "Uji HTTP ke go.wac.web.id mengembalikan 301 Moved Permanently dari nginx/1.27.5 menuju Location: https://go.wac.web.id/.",
                en: "HTTP request to go.wac.web.id returns 301 Moved Permanently from nginx/1.27.5 pointing to HTTPS."
            }
        },
        {
            id: "edge-https-padlock",
            group: "edge",
            w: 1366, h: 768,
            cmd: "browser -> https://go.wac.web.id/",
            tag: "05 · HTTPS PADLOCK & HEADERS [IP REDACTED]",
            caption: {
                id: "Browser menampilkan koneksi aman Let's Encrypt beserta inspektur header Reverse Proxy (Host, X-Forwarded-Proto). IP klien telah ditutup (redacted).",
                en: "Browser verifies secure Let's Encrypt connection plus forwarded reverse proxy headers. Client public IP has been redacted."
            }
        },
        // 02: Hardening Host (5..7)
        {
            id: "hardening-ufw-status",
            group: "hardening",
            w: 850, h: 652,
            cmd: "sudo ufw status verbose",
            tag: "06 · UFW FIREWALL ACTIVE",
            caption: {
                id: "Default incoming deny aktif — hanya port 22/tcp, 80/tcp, dan 443/tcp (IPv4 & IPv6) yang dibuka keluar.",
                en: "Default deny incoming policy active — only 22/tcp, 80/tcp, and 443/tcp (IPv4 & IPv6) are allowed."
            }
        },
        {
            id: "hardening-fail2ban-sshd",
            group: "hardening",
            w: 795, h: 694,
            cmd: "sudo fail2ban-client status sshd",
            tag: "07 · FAIL2BAN SSHD JAIL",
            caption: {
                id: "Layanan fail2ban aktif memantau systemd journal sshd dan mem-ban IP penyerang nyata (Banned IP list: 195.178.110.217).",
                en: "Fail2ban service active reading sshd journal and automatically banning real SSH scanner IP 195.178.110.217."
            }
        },
        {
            id: "hardening-apps-http2-up",
            group: "hardening",
            w: 859, h: 692,
            cmd: "docker compose ps && curl -I https://go.wac.web.id",
            tag: "08 · APPS UP POST-HARDENING",
            caption: {
                id: "Setelah UFW & Fail2ban diaktifkan, ke-4 container aplikasi & nginx-proxy tetap berjalan dan membalas HTTP/2 200.",
                en: "After enabling UFW & Fail2ban, all 4 edge/app containers remain up and serve HTTP/2 200."
            }
        },
        // 03: Data Isolation & Redis (8..12)
        {
            id: "data-iso-postgres",
            group: "data",
            w: 862, h: 320,
            cmd: "docker exec nginx-proxy getent hosts postgres",
            tag: "09 · ISOLATION GO-DB (INTERNAL)",
            caption: {
                id: "nginx-proxy gagal me-resolve host postgres; hanya app-go yang terhubung (172.22.0.2) di network internal: true.",
                en: "nginx-proxy cannot resolve postgres hostname; only app-go reaches 172.22.0.2 inside the internal: true bridge."
            }
        },
        {
            id: "data-iso-mysql",
            group: "data",
            w: 720, h: 122,
            cmd: "docker exec nginx-proxy getent hosts mysql",
            tag: "10 · ISOLATION LARAVEL-DB",
            caption: {
                id: "nginx-proxy tidak dapat me-resolve mysql; hanya app-laravel pada jaringan internal laravel-db yang mendapat IP 172.25.0.2.",
                en: "nginx-proxy gets zero DNS results for mysql while app-laravel resolves 172.25.0.2 inside laravel-db."
            }
        },
        {
            id: "data-iso-mongo",
            group: "data",
            w: 693, h: 150,
            cmd: "docker exec nginx-proxy getent hosts mongodb",
            tag: "11 · ISOLATION NODE-DB",
            caption: {
                id: "nginx-proxy tidak dapat me-resolve mongodb; hanya app-node pada jaringan internal node-db yang terhubung ke 172.24.0.2.",
                en: "nginx-proxy cannot resolve mongodb while app-node reaches 172.24.0.2 inside node-db."
            }
        },
        {
            id: "data-redis-auth-net",
            group: "data",
            w: 805, h: 155,
            cmd: "docker compose exec redis redis-cli info memory",
            tag: "12 · REDIS MEMORY & ISOLATION",
            caption: {
                id: "Redis memakai used_memory_human:1.04M dan hanya ter-resolve dari app-node (172.23.0.2), terblokir dari nginx-proxy.",
                en: "Redis uses 1.04M memory and resolves only from app-node (172.23.0.2), unreachable from nginx-proxy."
            }
        },
        {
            id: "data-redis-cache-hit-miss",
            group: "data",
            w: 845, h: 158,
            cmd: "curl -s https://node.wac.web.id/api/items",
            tag: "13 · REDIS CACHE MISS -> HIT",
            caption: {
                id: "Permintaan HTTPS pertama ke Node API berstatus cache: miss lalu permintaan kedua seketika menjadi cache: hit dengan fallback aman.",
                en: "First HTTPS Node API request returns cache: miss, immediately switching to cache: hit on repeat call."
            }
        },
        // 04: Disaster Recovery Drills (13..17)
        {
            id: "dr-postgres-drop-restore",
            group: "dr",
            w: 857, h: 689,
            cmd: "psql -c 'DROP TABLE items;' && gunzip ... | psql",
            tag: "14 · POSTGRES DROP & RESTORE",
            caption: {
                id: "Simulasi bencana pada PostgreSQL: DROP TABLE items lalu memulihkannya langsung dari arsip ~/backups/godb-*.sql.gz.",
                en: "PostgreSQL drill: dropping live table items then piping gzipped pg_dump archive back into godb."
            }
        },
        {
            id: "dr-postgres-verified",
            group: "dr",
            w: 848, h: 230,
            cmd: "curl -s https://go.wac.web.id/api/items",
            tag: "15 · POSTGRES RESTORE VERIFIED",
            caption: {
                id: "Verifikasi lewat HTTPS API Go pasca-restore mengonfirmasi source: postgresql dan baris data tes postgres kembali utuh.",
                en: "Live Go HTTPS API query post-restore confirms source: postgresql with restored rows intact."
            }
        },
        {
            id: "dr-mysql-drop-restore",
            group: "dr",
            w: 717, h: 523,
            cmd: "mysqldump -> DROP TABLE catatan -> restore",
            tag: "16 · MYSQL DROP & RESTORE DRILL",
            caption: {
                id: "Arsip ~/backups (Postgres, MySQL, Mongo, Redis), eksekusi DROP TABLE catatan di MySQL, restore gzip, lalu SELECT terverifikasi.",
                en: "Backup archive verification followed by MySQL DROP TABLE catatan, gzip restore, and verified SELECT output."
            }
        },
        {
            id: "dr-mongo-drop",
            group: "dr",
            w: 726, h: 478,
            cmd: "mongodump --archive --gzip && db.dropDatabase()",
            tag: "17 · MONGODB BACKUP & DROP DB",
            caption: {
                id: "Mencadangkan nodedb ke archive.gz lalu menjatuhkan database ({ ok: 1, dropped: 'nodedb' }) untuk uji pemulihan.",
                en: "Capturing gzipped mongodump archive of nodedb and deliberately dropping the database ({ ok: 1 })."
            }
        },
        {
            id: "dr-mongo-restore",
            group: "dr",
            w: 729, h: 344,
            cmd: "mongorestore --archive --gzip --drop < archive.gz",
            tag: "18 · MONGODB RESTORE VERIFIED",
            caption: {
                id: "Pemulihan mongorestore berhasil memulihkan 1 document(s) restored successfully dan 0 failures.",
                en: "mongorestore completes cleanly with 1 document(s) restored successfully and 0 document failures."
            }
        },
        // 05: Observability & Memory Tuning (18..21)
        {
            id: "obs-docker-stats-final",
            group: "obs",
            w: 681, h: 536,
            cmd: "docker stats --no-stream",
            tag: "19 · DOCKER STATS (12 CONTAINERS)",
            caption: {
                id: "Seluruh 12 container aktif berada jauh di bawah batas mem_limit (Go 4.97 MiB, Nginx 9.60 MiB, Prometheus 56.65 MiB, Grafana 135.4 MiB).",
                en: "All 12 active containers running comfortably under explicit mem_limit caps."
            }
        },
        {
            id: "obs-free-memory-final",
            group: "obs",
            w: 680, h: 200,
            cmd: "free -h",
            tag: "20 · HOST MEMORY (806 MiB / 1.9 GiB)",
            caption: {
                id: "Total RAM VPS hanya terpakai 806 MiB dari 1.9 GiB dengan 1.1 GiB memori tersedia saat semua stack hidup bersamaan.",
                en: "Host free -h reports just 806 MiB used out of 1.9 GiB total with 1.1 GiB available under full 12-container load."
            }
        },
        {
            id: "obs-grafana-node-exporter",
            group: "obs",
            w: 1366, h: 768,
            cmd: "https://grafana.wac.web.id (Node Exporter Full)",
            tag: "21 · GRAFANA NODE EXPORTER",
            caption: {
                id: "Dashboard Node Exporter Full menampilkan 2 CPU Cores, RAM 2 GiB (42.0% terpakai), CPU Busy 6.3%, Sys Load 8.5%, uptime 3.4 minggu.",
                en: "HTTPS Grafana Node Exporter Full dashboard: 2 CPU cores, 42.0% of 2 GiB RAM used, 6.3% CPU busy, 3.4 weeks uptime."
            }
        },
        {
            id: "obs-grafana-cadvisor",
            group: "obs",
            w: 1366, h: 768,
            cmd: "https://grafana.wac.web.id (cAdvisor Exporter)",
            tag: "22 · GRAFANA CADVISOR CONTAINERS",
            caption: {
                id: "Grafik CPU dan Memory per-container di Grafana berjalan lancar sesudah cAdvisor diarahkan ke socket containerd namespace moby.",
                en: "Per-container cAdvisor CPU and memory telemetry flowing into Grafana after applying the containerd moby namespace flags."
            }
        }
    ];

    const PROOF_INDEX = new Map(PROOFS.map((p, idx) => [p.id, idx]));

    // =========================================================================
    // 2. DATA STRUCTURES (ALL FACTUAL FROM EXISTING TABLES / REPO FILES)
    // =========================================================================
    const CONTAINERS = [
        { name: "mongodb", limitMb: 512, actualMb: 157.3, color: "#10B981", opt: { id: "Batas wiredTigerCacheSizeGB 0.25", en: "WiredTiger cache capped at 0.25 GB" } },
        { name: "grafana", limitMb: 192, actualMb: 135.4, color: "#F59E0B", opt: { id: "Signup OFF, HTTPS + WebSocket lewat Nginx", en: "Signup disabled, HTTPS + WebSocket proxy" } },
        { name: "prometheus", limitMb: 192, actualMb: 56.65, color: "#EAB308", opt: { id: "scrape_interval 30s, retensi TSDB 7 hari", en: "scrape_interval 30s, 7d TSDB retention" } },
        { name: "cadvisor", limitMb: 128, actualMb: 41.72, color: "#38BDF8", opt: { id: "housekeeping 30s, socket containerd moby", en: "housekeeping 30s, containerd moby namespace" } },
        { name: "app-laravel", limitMb: 256, actualMb: 21.49, color: "#FB7185", opt: { id: "APP_DEBUG=false, bridge internal MySQL", en: "APP_DEBUG=false, internal MySQL bridge" } },
        { name: "app-node", limitMb: 192, actualMb: 20.5, color: "#34D399", opt: { id: "init: true, cache Redis + graceful fallback", en: "init: true, Redis cache + graceful fallback" } },
        { name: "node-exporter", limitMb: 32, actualMb: 16.32, color: "#A78BFA", opt: { id: "Read-only rootfs metrik host", en: "Read-only host telemetry exporter" } },
        { name: "postgres", limitMb: 256, actualMb: 16.15, color: "#60A5FA", opt: { id: "Alpine image, healthcheck pg_isready", en: "Alpine build, pg_isready healthcheck" } },
        { name: "mysql", limitMb: 512, actualMb: 14.95, color: "#F97316", opt: { id: "innodb-buffer-pool 128M, perf_schema OFF, max_conn 30", en: "innodb-buffer-pool 128M, perf_schema OFF, max_conn 30" } },
        { name: "nginx-proxy", limitMb: 64, actualMb: 9.6, color: "#22C55E", opt: { id: "HTTP/2, drop 444 host asing", en: "HTTP/2, 444 drop unknown hosts" } },
        { name: "app-go", limitMb: 64, actualMb: 4.97, color: "#2DD4BF", opt: { id: "Binary terkompilasi net/http super ringan", en: "Compiled Go net/http binary (~4.97 MiB)" } },
        { name: "redis", limitMb: 96, actualMb: 1.25, color: "#EF4444", opt: { id: "maxmemory 64mb, allkeys-lru, AOF + auth", en: "maxmemory 64mb, allkeys-lru, AOF + requirepass" } }
    ];

    const ARCH = {
        width: 780,
        height: 368,
        zones: [
            { x: 14, y: 12, w: 752, h: 96, label: { id: "EDGE & HOST HARDENING (PORT PUBLIK: 22, 80, 443)", en: "EDGE & HOST HARDENING (PUBLIC PORTS: 22, 80, 443 ONLY)" } },
            { x: 14, y: 124, w: 752, h: 100, label: { id: "APPLICATION & VISUALIZATION LAYER (*-proxy BRIDGES)", en: "APPLICATION & VISUALIZATION LAYER (*-proxy BRIDGES)" } },
            { x: 14, y: 240, w: 752, h: 116, isolated: true, label: { id: "ISOLATED BACKEND & OBSERVABILITY TIER (internal: true — NO PUBLIC ROUTE)", en: "ISOLATED BACKEND & OBSERVABILITY TIER (internal: true — NO PUBLIC ROUTE)" } }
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
                id: "edge-fw", x: 34, y: 38, w: 196, h: 56,
                label: "UFW + Fail2ban", sub: "22 / 80 / 443 · SSH Key",
                proofId: "hardening-ufw-status",
                snippet: "sudo ufw default deny incoming\nsudo ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp\nsudo fail2ban-client status sshd",
                desc: {
                    id: "Memblokir seluruh port masuk selain 22, 80, dan 443/tcp serta membaca journal sshd untuk mem-ban IP brute-force secara otomatis.",
                    en: "Denies all incoming ports outside 22, 80, and 443/tcp while tailing the sshd systemd journal to ban brute-force attackers."
                }
            },
            {
                id: "nginx", x: 282, y: 38, w: 220, h: 56,
                label: "Nginx Reverse Proxy", sub: "TLS 1.3 · 301 · 444 (64m)",
                proofId: "edge-nginx-301-redirect",
                snippet: "server { listen 80 default_server; return 444; }\nserver { listen 443 ssl default_server; ssl_reject_handshake on; }\nlocation / { return 301 https://$host$request_uri; }",
                desc: {
                    id: "Satu-satunya container dengan port host 80/443. Memutus koneksi IP langsung/host asing (444 & ssl_reject_handshake) dan meneruskan trafik HTTPS ke 4 subdomain.",
                    en: "Sole container exposing host ports 80/443. Drops direct-IP/unknown host traffic via 444 & ssl_reject_handshake while routing 4 HTTPS subdomains."
                }
            },
            {
                id: "certbot", x: 554, y: 38, w: 192, h: 56,
                label: "Certbot Let's Encrypt", sub: "Webroot · tools profile",
                proofId: "edge-certbot-renew-dryrun",
                snippet: "certbot:\n  image: certbot/certbot\n  profiles: [\"tools\"]\n  volumes:\n    - ./certbot/www:/var/www/certbot",
                desc: {
                    id: "Ditempatkan pada profile 'tools' agar tidak memakan RAM harian; menerbitkan dan menguji perpanjangan sertifikat ECDSA multi-domain wac-apps.",
                    en: "Isolated under the 'tools' Compose profile for zero idle RAM; issues and verifies multi-domain wac-apps ECDSA TLS renewals."
                }
            },
            {
                id: "app-laravel", x: 34, y: 152, w: 162, h: 56,
                label: "app-laravel", sub: "PHP 8 · :8001 (256m)",
                proofId: "hardening-apps-http2-up",
                snippet: "app-laravel:\n  mem_limit: 256m\n  networks: [laravel-proxy, laravel-db]",
                desc: {
                    id: "Aplikasi Laravel production di behind-proxy bridge terpisah dengan APP_DEBUG=false dan graceful fallback bila DB belum siap.",
                    en: "Production Laravel app on isolated laravel-proxy & laravel-db bridges with APP_DEBUG=false and graceful DB fallback."
                }
            },
            {
                id: "app-node", x: 214, y: 152, w: 162, h: 56,
                label: "app-node", sub: "Express · :8002 (192m)",
                proofId: "data-redis-cache-hit-miss",
                snippet: "app-node:\n  init: true\n  mem_limit: 192m\n  networks: [node-proxy, node-cache, node-db]",
                desc: {
                    id: "Backend Express memakai init: true agar SIGTERM rapi, membaca Redis cache LRU terlebih dahulu sebelum query MongoDB.",
                    en: "Express service using init: true for clean SIGTERM handling, serving cached reads from Redis LRU before querying MongoDB."
                }
            },
            {
                id: "app-go", x: 394, y: 152, w: 162, h: 56,
                label: "app-go", sub: "net/http · :8003 (64m)",
                proofId: "dr-postgres-verified",
                snippet: "app-go:\n  mem_limit: 64m   # actual ~4.97 MiB\n  networks: [go-proxy, go-db]",
                desc: {
                    id: "Binary Go terkompilasi ultra-ringan (~4.97 MiB aktual) untuk /api/health dan CRUD /api/items dengan backing PostgreSQL 16.",
                    en: "Ultra-light compiled Go binary (~4.97 MiB actual) serving /api/health and /api/items backed by PostgreSQL 16."
                }
            },
            {
                id: "grafana", x: 574, y: 152, w: 172, h: 56,
                label: "Grafana OSS", sub: "HTTPS + WS (192m)",
                proofId: "obs-grafana-node-exporter",
                snippet: "GF_USERS_ALLOW_SIGN_UP: \"false\"\nGF_SERVER_ROOT_URL: https://grafana.wac.web.id",
                desc: {
                    id: "Dashboard telemetry terproteksi di grafana.wac.web.id dengan pendaftaran publik dimatikan dan dukungan WebSocket Grafana Live.",
                    en: "Authenticated Grafana dashboards at grafana.wac.web.id with public signup disabled and Nginx WebSocket upgrade support."
                }
            },
            {
                id: "mysql", x: 34, y: 268, w: 162, h: 64,
                label: "MySQL 8.0", sub: "InnoDB 128M (512m)",
                proofId: "data-iso-mysql",
                snippet: "--innodb-buffer-pool-size=128M\n--performance-schema=OFF\n--max-connections=30",
                desc: {
                    id: "Hanya berada di jaringan internal laravel-db. Dioptimasi agar buffer InnoDB tetap ramping di VPS 2 GiB dan lulus drill restore.",
                    en: "Pinned inside internal laravel-db. Tuned with 128M InnoDB buffer pool, performance-schema=OFF, and verified restore drill."
                }
            },
            {
                id: "mongo-redis", x: 214, y: 268, w: 162, h: 64,
                label: "MongoDB 7 + Redis 7", sub: "WT 0.25G · LRU 64m",
                proofId: "data-iso-mongo",
                snippet: "mongod --wiredTigerCacheSizeGB 0.25\nredis-server --requirepass $PW --maxmemory 64mb --maxmemory-policy allkeys-lru --appendonly yes",
                desc: {
                    id: "Dua layanan internal (node-db & node-cache). Redis memakai AOF + requirepass, sementara MongoDB dibatasi cache 0.25 GB.",
                    en: "Two internal bridges (node-db & node-cache). Redis enforces requirepass + AOF, while MongoDB caps WiredTiger at 0.25 GB."
                }
            },
            {
                id: "postgres", x: 394, y: 268, w: 162, h: 64,
                label: "PostgreSQL 16", sub: "Alpine · go-db (256m)",
                proofId: "data-iso-postgres",
                snippet: "networks:\n  go-db:\n    internal: true",
                desc: {
                    id: "Berjalan di jaringan internal go-db: hanya app-go yang dapat me-resolve hostname postgres dan terhubung ke port 5432.",
                    en: "Isolated inside internal go-db: only app-go can resolve postgres and reach port 5432."
                }
            },
            {
                id: "prom-stack", x: 574, y: 268, w: 172, h: 64,
                label: "Prometheus + Exporters", sub: "Node + cAdvisor (30s)",
                proofId: "obs-grafana-cadvisor",
                snippet: "scrape_interval: 30s\n--storage.tsdb.retention.time=7d\n--containerd=/run/containerd/containerd.sock --containerd-namespace=moby",
                desc: {
                    id: "Mengumpulkan metrik host (Node Exporter 32m) dan per-container (cAdvisor 128m via socket containerd moby) setiap 30 detik.",
                    en: "Collects host metrics (Node Exporter 32m) and per-container telemetry (cAdvisor 128m via containerd moby) every 30s."
                }
            }
        ]
    };

    const DRILLS = {
        postgres: {
            label: "PostgreSQL 16",
            steps: [
                {
                    kind: "ok",
                    title: { id: "1. Backup Gzip (pg_dump)", en: "1. Gzip Backup (pg_dump)" },
                    desc: { id: "Menyimpan snapshot database godb terkompresi ke ~/backups/godb-*.sql.gz sebelum simulasi.", en: "Saved compressed godb SQL archive to ~/backups/godb-*.sql.gz before running failure simulation." },
                    cmd: "docker compose exec -T postgres pg_dump -U godb_user godb | gzip > ~/backups/godb-$(date +%F).sql.gz",
                    proofId: "dr-postgres-drop-restore"
                },
                {
                    kind: "danger",
                    title: { id: "2. Simulasi Bencana (DROP TABLE)", en: "2. Disaster Drill (DROP TABLE)" },
                    desc: { id: "Menghapus tabel items secara langsung di PostgreSQL untuk memicu kondisi kehilangan data & aplikasi beralih ke fallback.", en: "Executed DROP TABLE items directly against live godb to simulate accidental table deletion." },
                    cmd: "docker compose exec -T postgres psql -U godb_user -d godb -c \"DROP TABLE items;\"",
                    proofId: "dr-postgres-drop-restore"
                },
                {
                    kind: "ok",
                    title: { id: "3. Restore & Verifikasi API", en: "3. Restore & API Verification" },
                    desc: { id: "Mengalirkan kembali arsip gzip ke psql lalu memverifikasi https://go.wac.web.id/api/items kembali menyajikan source: postgresql.", en: "Streamed gzip archive back through psql and confirmed https://go.wac.web.id/api/items returns source: postgresql." },
                    cmd: "gunzip -c ~/backups/godb-*.sql.gz | docker compose exec -T postgres psql -U godb_user -d godb && curl -s https://go.wac.web.id/api/items",
                    proofId: "dr-postgres-verified"
                }
            ]
        },
        mysql: {
            label: "MySQL 8.0",
            steps: [
                {
                    kind: "ok",
                    title: { id: "1. Backup --single-transaction", en: "1. Backup --single-transaction" },
                    desc: { id: "Mencadangkan tabel uji laraveldb secara konsisten ke ~/backups/laraveldb-*.sql.gz tanpa mengunci layanan.", en: "Dumped laraveldb cleanly via mysqldump --single-transaction into gzip archive." },
                    cmd: "docker compose exec -T mysql sh -c 'mysqldump -u root -p\"$MYSQL_ROOT_PASSWORD\" --single-transaction laraveldb' | gzip > ~/backups/laraveldb-$(date +%F).sql.gz",
                    proofId: "dr-mysql-drop-restore"
                },
                {
                    kind: "danger",
                    title: { id: "2. Simulasi Bencana (DROP TABLE)", en: "2. Disaster Drill (DROP TABLE)" },
                    desc: { id: "Menjatuhkan tabel catatan pada laraveldb untuk memverifikasi prosedur pemulihan penuh.", en: "Dropped table catatan on live laraveldb to test rapid recovery." },
                    cmd: "docker compose exec -T mysql sh -c 'mysql -u root -p\"$MYSQL_ROOT_PASSWORD\" laraveldb -e \"DROP TABLE catatan;\"'",
                    proofId: "dr-mysql-drop-restore"
                },
                {
                    kind: "ok",
                    title: { id: "3. Restore & SELECT Verification", en: "3. Restore & SELECT Verification" },
                    desc: { id: "Memulihkan file gzip ke mysql lalu menjalankan SELECT * FROM catatan — baris 'data uji mysql' kembali utuh.", en: "Imported gzipped dump back into MySQL and verified SELECT * FROM catatan returns the original row intact." },
                    cmd: "gunzip -c ~/backups/laraveldb-*.sql.gz | docker compose exec -T mysql sh -c 'mysql -u root -p\"$MYSQL_ROOT_PASSWORD\" laraveldb'",
                    proofId: "dr-mysql-drop-restore"
                }
            ]
        },
        mongo: {
            label: "MongoDB 7",
            steps: [
                {
                    kind: "ok",
                    title: { id: "1. Backup Archive (mongodump)", en: "1. Archive Backup (mongodump)" },
                    desc: { id: "Membuat arsip terkompresi nodedb-*.archive.gz dengan otentikasi admin untuk koleksi nodedb.items.", en: "Created gzipped mongodump archive nodedb-*.archive.gz covering nodedb.items." },
                    cmd: "docker compose exec -T mongodb mongodump -u nodeadmin -p \"...\" --authenticationDatabase admin --db nodedb --archive --gzip > ~/backups/nodedb-$(date +%F).archive.gz",
                    proofId: "dr-mongo-drop"
                },
                {
                    kind: "danger",
                    title: { id: "2. Simulasi Bencana (dropDatabase)", en: "2. Disaster Drill (dropDatabase)" },
                    desc: { id: "Menghapus keseluruhan database nodedb ({ ok: 1, dropped: 'nodedb' }) lewat mongosh.", en: "Dropped entire nodedb database ({ ok: 1, dropped: 'nodedb' }) via mongosh." },
                    cmd: "docker compose exec -T mongodb mongosh --quiet ... nodedb --eval \"db.dropDatabase()\"",
                    proofId: "dr-mongo-drop"
                },
                {
                    kind: "ok",
                    title: { id: "3. Restore & Validasi Dokumen", en: "3. Restore & Document Check" },
                    desc: { id: "Memulihkan lewat mongorestore --archive --gzip --drop: 1 document(s) restored successfully, 0 failures.", en: "Restored via mongorestore --archive --gzip --drop: 1 document(s) restored successfully, 0 failures." },
                    cmd: "docker compose exec -T mongodb mongorestore -u nodeadmin -p \"...\" --authenticationDatabase admin --archive --gzip --drop < ~/backups/nodedb-*.archive.gz",
                    proofId: "dr-mongo-restore"
                }
            ]
        }
    };

    const LESSONS = [
        {
            tag: "OBSERVABILITY · CADVISOR",
            problem: {
                id: "Error cAdvisor tidak membaca metrik container pada runtime Docker modern.",
                en: "cAdvisor error failing to read container metrics on modern Docker overlayfs."
            },
            cause: {
                id: "Konfigurasi cAdvisor bawaan tidak menunjuk langsung ke socket containerd & namespace moby ([TODO: tambah pesan log mentah cAdvisor jika dibutuhkan]).",
                en: "Default cAdvisor flags did not bind containerd socket & moby namespace explicitly ([TODO: append raw cAdvisor error log if needed])."
            },
            solution: {
                id: "Menambahkan --containerd=/run/containerd/containerd.sock, --containerd-namespace=moby, dan --housekeeping_interval=30s di docker-compose.yml.",
                en: "Set --containerd=/run/containerd/containerd.sock, --containerd-namespace=moby, and --housekeeping_interval=30s in docker-compose.yml."
            }
        },
        {
            tag: "MEMORY · 2 GiB VPS LIMIT",
            problem: {
                id: "Menjaga 12 container (3 DB, 3 App, Redis, Monitoring) stabil di VPS 2 vCPU / 2 GiB RAM.",
                en: "Keeping 12 containers (3 DBs, 3 apps, Redis, Monitoring) stable on a 2 vCPU / 2 GiB RAM VPS."
            },
            cause: {
                id: "Konfigurasi default DB & interval scrape Prometheus 15s berisiko memicu OOM di server ber-RAM kecil.",
                en: "Default database memory pools and 15s Prometheus scraping risk hitting host RAM ceilings."
            },
            solution: {
                id: "Terapkan mem_limit per container, InnoDB 128M, WiredTiger 0.25G, Redis 64m LRU, & scrape 30s — RAM host bertahan di 806 MiB (42%).",
                en: "Enforced strict mem_limit caps, InnoDB 128M, WiredTiger 0.25G, Redis 64m LRU, & 30s scrape — host stays at 806 MiB (42%)."
            }
        },
        {
            tag: "SECURITY · INTERNAL BRIDGE",
            problem: {
                id: "Risiko container publik (Nginx) atau app lain dapat memindai/menjangkau port database internal.",
                en: "Risk of public-facing proxy or unrelated containers scanning internal database engines."
            },
            cause: {
                id: "Menaruh semua container di satu bridge Docker default membuka resolusi DNS & akses port antar seluruh layanan.",
                en: "Placing all services on one flat Docker bridge exposes internal DNS & ports across containers."
            },
            solution: {
                id: "Memisah jaringan menjadi 5 internal: true bridges (go-db, laravel-db, node-db, node-cache, monitoring) + UFW hanya port 22/80/443.",
                en: "Segmented into 5 internal: true networks alongside UFW allowing strictly ports 22, 80, and 443."
            }
        }
    ];

    const I18N_CS = {
        id: {
            skip: "Lewati ke konten utama",
            "nav.back": "Kembali ke Portofolio",
            "nav.toc": "LAB CHAPTERS",
            "nav.ch0": "00 / Arsitektur",
            "nav.ch1": "01 / Edge & TLS",
            "nav.ch2": "02 / Hardening",
            "nav.ch3": "03 / Isolasi DB",
            "nav.ch4": "04 / Drill Restore",
            "nav.ch5": "05 / RAM & Grafana",
            "nav.ch6": "06 / Lessons",
            "nav.ch7": "07 / Artikel",
            "hero.badge": "LAB JOURNAL · DEVOPS",
            "hero.title": "Orkestrasi 12 Container, Hardening & Observability di VPS 2 GiB RAM",
            "hero.summaryShort": "Lab produksi end-to-end menjalankan Laravel, Node.js, Go, 3 DB + Redis, dan Grafana di bawah 1 GiB RAM dengan isolasi network ketat.",
            "hero.tldr1": "Nginx Reverse Proxy default-deny (TLSv1.3 Certbot, 301 redirect, drop IP/host asing 444).",
            "hero.tldr2": "Firewall UFW (22/80/443), SSH key-only, dan Fail2ban ban IP brute-force nyata.",
            "hero.tldr3": "5 network internal: true mengunci Postgres, MySQL, MongoDB, Redis & exporter + uji restore.",
            "hero.tldr4": "Semua 12 container stabil pada 806 MiB / 1.9 GiB RAM (42%) dan 6.3% CPU.",
            "hero.contextBtn": "Baca konteks lengkap",
            "hero.lead": "Di proyek ini saya membangun seluruh alur infrastruktur produksi dari nol di atas satu VPS Linux dengan sumber daya terbatas (2 vCPU, 2 GiB RAM): mulai dari Nginx Reverse Proxy dengan TLS Let's Encrypt otomatis, hardening firewall UFW & Fail2ban, isolasi jaringan 3 aplikasi multi-runtime (Laravel, Node.js, Go) beserta 3 database + Redis LRU, simulasi bencana backup-restore, hingga stack observability penuh (Prometheus, Grafana, cAdvisor, Node Exporter).",
            "hero.masteryText": "Menjalankan 12 container di server ber-RAM besar itu mudah. Ketika kapasitas hanya 2 GiB, setiap megabyte buffer database, interval scrape 30s, socket containerd pada cAdvisor, hingga isolasi DNS internal harus dihitung dan diuji langsung agar sistem bebas OOM killer — dan hasilnya seluruh stack berjalan nyaman dengan RAM terpakai hanya 806 MiB (42%).",
            "term.skip": "Skip",
            "kpi.unitContainers": "Containers",
            "kpi.unitNetworks": "Networks",
            "kpi.unitLoss": "Data Loss",
            "kpi.containers": "Berjalan bersamaan stabil",
            "kpi.ram": "RAM terpakai (42%, 1.1 GiB bebas)",
            "kpi.networks": "Isolasi internal: true ketat",
            "kpi.dr": "Backup & Restore 3 DB + Redis teruji",
            "ch0.title": "Topologi Jaringan & Simulasi Trafik",
            "ch0.desc": "Klik node untuk inspeksi konfigurasi & bukti, atau uji rute request vs blokade akses DB dari Nginx.",
            "arch.simReq": "Simulasi Request (Go + Postgres)",
            "arch.simBlock": "Coba Akses DB dari Nginx",
            "arch.viewIsoProof": "Buka Bukti Isolasi Network",
            "arch.viewProof": "Lihat Bukti",
            "arch.idleMsg": "Siap · Klik node untuk detail, atau jalankan simulasi di atas.",
            "arch.simStep": "Mengirim paket",
            "arch.simDone": "Sukses: Request HTTPS diteruskan aman dari Edge -> app-go -> internal PostgreSQL 16.",
            "arch.blockedMsg": "DIBLOKIR · internal: true — tidak ada rute (nginx-proxy gagal resolve/akses postgres).",
            "ch1.title": "Nginx Reverse Proxy Default-Deny & Certbot TLS",
            "ch1.desc": "Satu gerbang HTTP/2 & TLSv1.3 untuk 4 subdomain; IP/host asing diputus 444 & ssl_reject_handshake, HTTP di-redirect 301 ke HTTPS, Certbot diisolasi ke tools profile.",
            "ch2.title": "UFW Default-Deny & Fail2ban Brute-Force Guard",
            "ch2.desc": "Hanya port 22, 80, dan 443/tcp dibuka di UFW; jail Fail2ban memantau systemd journal sshd dan otomatis mem-ban IP penyerang.",
            "ch3.title": "5 Network Internal & Redis 64 MB LRU",
            "ch3.desc": "Go/Postgres, Laravel/MySQL, dan Node/Mongo+Redis masing-masing terkunci di bridge internal: true. Nginx tidak dapat me-resolve hostname database apa pun.",
            "ch4.title": "Simulasi Bencana: Backup → DROP → Restore Terverifikasi",
            "ch4.desc": "Pilih database untuk menelusuri 3 tahapan uji bencana nyata hingga data kembali terbaca utuh tanpa kehilangan satu baris pun.",
            "ch5.title": "Visualizer Memori 2 GiB & Telemetry Grafana",
            "ch5.desc": "Bandingkan batas keras mem_limit Docker Compose melawan penggunaan aktual docker stats yang menjaga sistem nyaman di 806 MiB / 1.9 GiB.",
            "ram.title": "ALOKASI RAM HOST (2048 MiB)",
            "ram.modeActual": "Aktual (docker stats)",
            "ram.modeLimit": "Batas (limit)",
            "ram.actualSummary": "Total Container RSS: 496.4 MiB | Host Used (free -h): 806 MiB / 1.9 GiB (42%)",
            "ram.limitSummary": "Total Plafon mem_limit 12 Container: 2496 MiB (dibatasi agar tidak meluap)",
            "ram.freeLabel": "Sisa / Buffer Host",
            "ram.tableSummary": "Lihat tabel lengkap 12 container & tuning",
            "tbl.service": "Layanan",
            "tbl.cap": "Batas mem_limit",
            "tbl.actual": "Aktual (docker stats)",
            "tbl.tuning": "Konfigurasi Optimasi",
            "ch6.title": "Catatan Troubleshooting & Keputusan Teknis",
            "cta.title": "Seri Artikel LinkedIn & Kode Konfigurasi",
            "cta.desc": "Baca pembahasan bertahap 3 bagian di LinkedIn atau pelajari file docker-compose.yml, nginx/default.conf, dan prometheus.yml di GitHub.",
            "cta.repo": "Lihat Repository GitHub",
            "art.1": "Nginx Reverse Proxy, Certbot TLS & Host Hardening",
            "art.sub1": "Edge routing HTTP/2, 444 reject, 301 HTTPS, UFW & Fail2ban jail sshd.",
            "art.2": "Isolasi DB, Redis Caching & Uji Backup-Restore",
            "art.sub2": "5 Docker network internal: true, cache MISS/HIT, dan drill pemulihan 3 DB.",
            "art.3": "Prometheus, Grafana, cAdvisor & Optimasi VPS 2GB",
            "art.sub3": "Tuning mem_limit 12 container, perbaikan socket cAdvisor & dashboard telemetry.",
            "ev.zoom": "Perbesar",
            "dr.openProof": "Perbesar Bukti Langkah Ini",
            "les.prob": "Masalah",
            "les.cause": "Penyebab",
            "les.sol": "Solusi",
            "lb.reset": "Reset",
            "lb.close": "Tutup pratinjau",
            "lb.prev": "Gambar sebelumnya",
            "lb.next": "Gambar berikutnya"
        },
        en: {
            skip: "Skip to main content",
            "nav.back": "Back to Portfolio",
            "nav.toc": "LAB CHAPTERS",
            "nav.ch0": "00 / Architecture",
            "nav.ch1": "01 / Edge & TLS",
            "nav.ch2": "02 / Hardening",
            "nav.ch3": "03 / DB Isolation",
            "nav.ch4": "04 / Restore Drill",
            "nav.ch5": "05 / RAM & Grafana",
            "nav.ch6": "06 / Lessons",
            "nav.ch7": "07 / Articles",
            "hero.badge": "LAB JOURNAL · DEVOPS",
            "hero.title": "12-Container Orchestration, Hardening & Observability on a 2 GiB VPS",
            "hero.summaryShort": "End-to-end production lab running Laravel, Node.js, Go, 3 DBs + Redis, and Grafana under 1 GiB live RAM with strict internal isolation.",
            "hero.tldr1": "Default-deny Nginx Reverse Proxy (Certbot TLSv1.3, 301 redirect, 444 drop unknown hosts).",
            "hero.tldr2": "UFW firewall (22/80/443 only), SSH key auth, and Fail2ban banning live brute-force IPs.",
            "hero.tldr3": "5 internal: true networks isolating Postgres, MySQL, MongoDB, Redis & exporters + restore drills.",
            "hero.tldr4": "All 12 containers running steadily at 806 MiB / 1.9 GiB host RAM (42%) and 6.3% CPU.",
            "hero.contextBtn": "Read full context",
            "hero.lead": "In this project I engineered a full production-style Linux VPS stack from scratch under tight resource limits (2 vCPU, 2 GiB RAM): Nginx Reverse Proxy with automated Let's Encrypt TLS, UFW & Fail2ban hardening, isolated networks across 3 runtimes (Laravel, Node.js, Go), 3 database engines + Redis LRU, disaster recovery drills, and Prometheus + Grafana + cAdvisor observability.",
            "hero.masteryText": "Running 12 containers on a large cloud VM is trivial. Fitting them inside 2 GiB RAM requires tuning every database buffer, tightening 30s scrape intervals, fixing cAdvisor containerd namespace bindings, and proving strict internal DNS isolation — keeping host RAM usage at just 806 MiB (42%).",
            "term.skip": "Skip",
            "kpi.unitContainers": "Containers",
            "kpi.unitNetworks": "Networks",
            "kpi.unitLoss": "Data Loss",
            "kpi.containers": "Running concurrently & healthy",
            "kpi.ram": "RAM used (42%, 1.1 GiB available)",
            "kpi.networks": "Strict internal: true isolation",
            "kpi.dr": "3 DBs + Redis backup & restore verified",
            "ch0.title": "Network Topology & Traffic Simulation",
            "ch0.desc": "Click any node to inspect its config & proof, or simulate a valid Go request vs a blocked DB access attempt from Nginx.",
            "arch.simReq": "Simulate Request (Go + Postgres)",
            "arch.simBlock": "Try DB Access from Nginx",
            "arch.viewIsoProof": "Open Network Isolation Proof",
            "arch.viewProof": "View Proof",
            "arch.idleMsg": "Ready · Select any node for details, or run a simulation above.",
            "arch.simStep": "Routing packet",
            "arch.simDone": "Success: HTTPS request routed safely from Edge -> app-go -> internal PostgreSQL 16.",
            "arch.blockedMsg": "BLOCKED · internal: true — no route (nginx-proxy cannot resolve/reach postgres).",
            "ch1.title": "Default-Deny Nginx Reverse Proxy & Certbot TLS",
            "ch1.desc": "Single HTTP/2 & TLSv1.3 gateway for 4 subdomains; unknown IPs/hosts are dropped via 444 & ssl_reject_handshake while HTTP redirects 301 to HTTPS.",
            "ch2.title": "Strict UFW Firewall & Fail2ban Intrusion Guard",
            "ch2.desc": "Only ports 22, 80, and 443/tcp remain open in UFW while Fail2ban reads sshd systemd journal to ban brute-force scanners.",
            "ch3.title": "5 Internal Networks & Redis 64 MB LRU",
            "ch3.desc": "Go/Postgres, Laravel/MySQL, and Node/Mongo+Redis sit on dedicated internal: true bridges unreachable from Nginx.",
            "ch4.title": "Disaster Drills: Backup → DROP → Verified Restore",
            "ch4.desc": "Select a database engine to step through live backup, destructive DROP simulation, and verified restoration.",
            "ch5.title": "2 GiB RAM Budget Visualizer & Grafana Telemetry",
            "ch5.desc": "Compare Docker Compose mem_limit caps against live docker stats usage keeping host RAM at 806 MiB / 1.9 GiB.",
            "ram.title": "HOST MEMORY ALLOCATION (2048 MiB)",
            "ram.modeActual": "Actual (docker stats)",
            "ram.modeLimit": "Cap (mem_limit)",
            "ram.actualSummary": "Container RSS Sum: 496.4 MiB | Host Used (free -h): 806 MiB / 1.9 GiB (42%)",
            "ram.limitSummary": "Configured mem_limit Sum (12 Containers): 2496 MiB ceiling",
            "ram.freeLabel": "Host Headroom",
            "ram.tableSummary": "View full 12-container tuning table",
            "tbl.service": "Service",
            "tbl.cap": "mem_limit Cap",
            "tbl.actual": "Live (docker stats)",
            "tbl.tuning": "Optimization Applied",
            "ch6.title": "Troubleshooting Notes & Engineering Decisions",
            "cta.title": "3-Part LinkedIn Series & Infrastructure Code",
            "cta.desc": "Read the full step-by-step LinkedIn series or inspect docker-compose.yml, nginx/default.conf, and prometheus.yml on GitHub.",
            "cta.repo": "View GitHub Repository",
            "art.1": "Nginx Reverse Proxy, Certbot TLS & Host Hardening",
            "art.sub1": "Edge HTTP/2 routing, 444 drop, 301 HTTPS, UFW & Fail2ban sshd jail.",
            "art.2": "DB Isolation, Redis Caching & Backup-Restore Drills",
            "art.sub2": "5 internal: true bridges, cache MISS/HIT, and 3-DB restore verification.",
            "art.3": "Prometheus, Grafana, cAdvisor & 2GB VPS Tuning",
            "art.sub3": "12-container mem_limit tuning, cAdvisor socket fix & live telemetry.",
            "ev.zoom": "Zoom",
            "dr.openProof": "Zoom Step Proof",
            "les.prob": "Problem",
            "les.cause": "Root Cause",
            "les.sol": "Solution",
            "lb.reset": "Reset",
            "lb.close": "Close preview",
            "lb.prev": "Previous image",
            "lb.next": "Next image"
        }
    };

    let lang = document.documentElement.lang === "en" ? "en" : "id";
    const t = (key) => (I18N_CS[lang] && I18N_CS[lang][key]) || key;

    // Helper: create responsive <picture> (WebP + JPEG fallback + dimensions + lazy/async)
    function createProofPicture(proof, eager = false) {
        const pic = document.createElement("picture");
        const src = document.createElement("source");
        src.type = "image/webp";
        src.srcset = `images/vps-lab/${proof.id}.webp`;
        const img = document.createElement("img");
        img.src = `images/vps-lab/${proof.id}.jpeg`;
        img.alt = proof.caption[lang] || proof.caption.id;
        img.width = proof.w;
        img.height = proof.h;
        img.loading = eager ? "eager" : "lazy";
        img.decoding = "async";
        pic.append(src, img);
        return pic;
    }

    // =========================================================================
    // 3. MINI TERMINAL AUTO-TYPING (hero)
    // =========================================================================
    function initMiniTerminal() {
        const outEl = document.getElementById("cs-term-output");
        const skipBtn = document.getElementById("cs-term-skip");
        if (!outEl) return;

        const lines = [
            "$ docker compose up -d",
            "[+] Running 17/17  Networks: 9 (5 internal: true)  Containers: 12 Started",
            "$ docker ps --format 'table {{.Names}}\\t{{.Status}}'",
            "nginx-proxy (Up)  app-go (Up)  app-node (Up)  app-laravel (Up)",
            "postgres (healthy)  mysql (healthy)  mongodb (healthy)  redis (healthy)",
            "prometheus (Up)  grafana (Up)  cadvisor (Up)  node-exporter (Up)",
            "$ docker stats --no-stream",
            "CONTAINERS: 12   SUM RSS: 496.4 MiB   HOST free -h: 806 MiB / 1.9 GiB (42%)",
            "$ sudo ufw status",
            "Status: active  |  ALLOW IN: 22/tcp, 80/tcp, 443/tcp (Default: deny)"
        ];

        const fullText = lines.join("\n");
        let timer = null;
        let finished = false;

        function finishNow() {
            if (timer) clearTimeout(timer);
            finished = true;
            outEl.textContent = fullText;
            if (skipBtn) skipBtn.hidden = true;
        }

        if (skipBtn) skipBtn.addEventListener("click", finishNow);

        if (reducedMotionQuery.matches) {
            finishNow();
            return;
        }

        let lineIdx = 0;
        let charIdx = 0;
        let current = "";

        function step() {
            if (finished) return;
            const line = lines[lineIdx];
            if (line.startsWith("$ ")) {
                if (charIdx < line.length) {
                    current += line[charIdx++];
                    outEl.textContent = current + "_";
                    timer = setTimeout(step, 24);
                } else {
                    current += "\n";
                    lineIdx++;
                    charIdx = 0;
                    timer = setTimeout(step, 180);
                }
            } else {
                current += line + (lineIdx < lines.length - 1 ? "\n" : "");
                outEl.textContent = current;
                lineIdx++;
                charIdx = 0;
                if (lineIdx >= lines.length) {
                    finishNow();
                    return;
                }
                timer = setTimeout(step, 220);
            }
        }

        step();
    }

    // =========================================================================
    // 4. ANIMATED KPI COUNT-UP
    // =========================================================================
    function initKpiCounters() {
        const kpiGrid = document.getElementById("cs-kpi-grid");
        if (!kpiGrid) return;
        const els = Array.from(kpiGrid.querySelectorAll(".cs-count"));

        function runCount() {
            if (reducedMotionQuery.matches) {
                els.forEach((el) => { el.textContent = el.getAttribute("data-target"); });
                return;
            }
            const start = performance.now();
            const dur = 850;
            function frame(now) {
                const p = Math.min(1, (now - start) / dur);
                const ease = 1 - Math.pow(1 - p, 3);
                els.forEach((el) => {
                    const target = Number(el.getAttribute("data-target")) || 0;
                    el.textContent = String(Math.round(target * ease));
                });
                if (p < 1) requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
        }

        const obs = new IntersectionObserver((entries, o) => {
            if (entries.some((e) => e.isIntersecting)) {
                runCount();
                o.disconnect();
            }
        }, { threshold: 0.25 });
        obs.observe(kpiGrid);
    }

    // =========================================================================
    // 5. SCROLL-SPY (DESKTOP SIDEBAR + MOBILE RAIL)
    // =========================================================================
    function initScrollSpy() {
        const links = Array.from(document.querySelectorAll("[data-spy]"));
        const sections = ["ch-arch", "ch-edge", "ch-security", "ch-data", "ch-dr", "ch-obs", "ch-lessons", "ch-articles"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);
        if (!links.length || !sections.length) return;

        function setActive(id) {
            links.forEach((a) => {
                const match = a.getAttribute("data-spy") === id;
                a.classList.toggle("is-active", match);
                if (match && a.closest(".cs-mobile-rail") && typeof a.scrollIntoView === "function") {
                    a.scrollIntoView({ inline: "nearest", block: "nearest" });
                }
            });
        }

        const obs = new IntersectionObserver((entries) => {
            const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible.length > 0) setActive(visible[0].target.id);
        }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

        sections.forEach((sec) => obs.observe(sec));
    }

    // =========================================================================
    // 6. INTERACTIVE ARCHITECTURE + SIMULATION + INSPECTOR
    // =========================================================================
    let activeNodeId = "edge-fw";
    let simTimer = null;

    function initArchitecture() {
        const svgHost = document.getElementById("cs-arch-svg");
        const statusEl = document.getElementById("cs-arch-status");
        const simReqBtn = document.getElementById("cs-sim-request");
        const simBlockBtn = document.getElementById("cs-sim-blocked");
        const isoProofBtn = document.getElementById("cs-open-iso-proof");
        const nodeProofBtn = document.getElementById("cs-node-proof-btn");

        if (!svgHost) return;

        function updateInspector(nodeId) {
            activeNodeId = nodeId;
            const node = ARCH.nodes.find((n) => n.id === nodeId) || ARCH.nodes[0];
            const titleEl = document.getElementById("cs-node-title");
            const kickerEl = document.getElementById("cs-node-kicker");
            const descEl = document.getElementById("cs-node-desc");
            const snipEl = document.getElementById("cs-node-snippet");

            if (kickerEl) kickerEl.textContent = node.sub;
            if (titleEl) titleEl.textContent = node.label;
            if (descEl) descEl.textContent = node.desc[lang];
            if (snipEl) snipEl.textContent = node.snippet;

            svgHost.querySelectorAll(".arch-node").forEach((g) => {
                g.classList.toggle("is-active", g.getAttribute("data-node-id") === node.id);
            });
        }

        function renderSvg() {
            svgHost.replaceChildren();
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
                const ax = a.x + a.w / 2, ay = a.y + a.h / 2;
                const bx = b.x + b.w / 2, by = b.y + b.h / 2;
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

            // Layer for blocked route animation + moving packet dot
            const fxLayer = document.createElementNS(ns, "g");
            fxLayer.setAttribute("id", "cs-arch-fx");

            ARCH.nodes.forEach((node) => {
                const g = document.createElementNS(ns, "g");
                g.setAttribute("class", "arch-node");
                g.setAttribute("data-node-id", node.id);
                g.setAttribute("tabindex", "0");
                g.setAttribute("role", "button");
                g.setAttribute("aria-label", `${node.label}: ${node.desc[lang]}`);

                const rect = document.createElementNS(ns, "rect");
                rect.setAttribute("x", String(node.x));
                rect.setAttribute("y", String(node.y));
                rect.setAttribute("width", String(node.w));
                rect.setAttribute("height", String(node.h));
                rect.setAttribute("rx", "10");
                rect.setAttribute("class", "arch-node-box");

                const titleT = document.createElementNS(ns, "text");
                titleT.setAttribute("x", String(node.x + node.w / 2));
                titleT.setAttribute("y", String(node.y + (node.h > 60 ? 26 : 24)));
                titleT.setAttribute("text-anchor", "middle");
                titleT.setAttribute("class", "arch-node-title");
                titleT.textContent = node.label;

                const sub = document.createElementNS(ns, "text");
                sub.setAttribute("x", String(node.x + node.w / 2));
                sub.setAttribute("y", String(node.y + (node.h > 60 ? 44 : 41)));
                sub.setAttribute("text-anchor", "middle");
                sub.setAttribute("class", "arch-node-sub");
                sub.textContent = node.sub;

                g.append(rect, titleT, sub);
                g.addEventListener("focus", () => updateInspector(node.id));
                g.addEventListener("click", () => updateInspector(node.id));
                g.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        updateInspector(node.id);
                    }
                });
                svg.append(g);
            });

            svg.append(fxLayer);
            svgHost.append(svg);
            updateInspector(activeNodeId);
        }

        function clearSim() {
            if (simTimer) clearInterval(simTimer);
            const fx = document.getElementById("cs-arch-fx");
            if (fx) fx.replaceChildren();
            svgHost.querySelectorAll(".arch-node").forEach((g) => g.classList.remove("is-sim-lit", "is-sim-blocked"));
        }

        function runRequestSim() {
            clearSim();
            if (isoProofBtn) isoProofBtn.hidden = true;
            if (statusEl) statusEl.classList.remove("is-error");

            const pathIds = ["edge-fw", "nginx", "app-go", "postgres"];
            const fx = document.getElementById("cs-arch-fx");
            const ns = "http://www.w3.org/2000/svg";
            const dot = document.createElementNS(ns, "circle");
            dot.setAttribute("r", "6");
            dot.setAttribute("class", "cs-sim-packet");
            if (fx) fx.append(dot);

            let stepIdx = 0;
            const advance = () => {
                const id = pathIds[stepIdx];
                const node = ARCH.nodes.find((n) => n.id === id);
                if (node) {
                    updateInspector(id);
                    const g = svgHost.querySelector(`.arch-node[data-node-id="${id}"]`);
                    if (g) g.classList.add("is-sim-lit");
                    dot.setAttribute("cx", String(node.x + node.w / 2));
                    dot.setAttribute("cy", String(node.y + node.h / 2));
                    if (statusEl) {
                        statusEl.textContent = stepIdx === pathIds.length - 1
                            ? t("arch.simDone")
                            : `${t("arch.simStep")}: ${node.label}...`;
                    }
                }
                stepIdx++;
                if (stepIdx >= pathIds.length) {
                    clearInterval(simTimer);
                }
            };

            if (reducedMotionQuery.matches) {
                pathIds.forEach((id) => {
                    const g = svgHost.querySelector(`.arch-node[data-node-id="${id}"]`);
                    if (g) g.classList.add("is-sim-lit");
                });
                updateInspector("postgres");
                if (statusEl) statusEl.textContent = t("arch.simDone");
                return;
            }

            advance();
            simTimer = setInterval(advance, 520);
        }

        function runBlockedSim() {
            clearSim();
            if (isoProofBtn) isoProofBtn.hidden = false;
            const fx = document.getElementById("cs-arch-fx");
            const ns = "http://www.w3.org/2000/svg";
            const nginx = ARCH.nodes.find((n) => n.id === "nginx");
            const pg = ARCH.nodes.find((n) => n.id === "postgres");
            if (fx && nginx && pg) {
                const x1 = nginx.x + nginx.w / 2;
                const y1 = nginx.y + nginx.h;
                const x2 = pg.x + pg.w / 2;
                const y2 = pg.y - 6;
                const line = document.createElementNS(ns, "line");
                line.setAttribute("x1", String(x1));
                line.setAttribute("y1", String(y1));
                line.setAttribute("x2", String(x2));
                line.setAttribute("y2", String(y2));
                line.setAttribute("class", "cs-sim-blocked-line");

                const mx = (x1 + x2) / 2;
                const my = (y1 + y2) / 2;
                const badge = document.createElementNS(ns, "circle");
                badge.setAttribute("cx", String(mx));
                badge.setAttribute("cy", String(my));
                badge.setAttribute("r", "12");
                badge.setAttribute("class", "cs-sim-blocked-badge");
                const txt = document.createElementNS(ns, "text");
                txt.setAttribute("x", String(mx));
                txt.setAttribute("y", String(my + 4));
                txt.setAttribute("text-anchor", "middle");
                txt.setAttribute("class", "cs-sim-blocked-x");
                txt.textContent = "✕";

                fx.append(line, badge, txt);
            }
            const pgEl = svgHost.querySelector('.arch-node[data-node-id="postgres"]');
            if (pgEl) pgEl.classList.add("is-sim-blocked");
            updateInspector("postgres");
            if (statusEl) {
                statusEl.classList.add("is-error");
                statusEl.textContent = t("arch.blockedMsg");
            }
        }

        if (simReqBtn) simReqBtn.addEventListener("click", runRequestSim);
        if (simBlockBtn) simBlockBtn.addEventListener("click", runBlockedSim);
        if (isoProofBtn) {
            isoProofBtn.addEventListener("click", () => {
                openLightbox(PROOF_INDEX.get("data-iso-postgres") || 0, isoProofBtn);
            });
        }
        if (nodeProofBtn) {
            nodeProofBtn.addEventListener("click", () => {
                const node = ARCH.nodes.find((n) => n.id === activeNodeId);
                const idx = node && PROOF_INDEX.has(node.proofId) ? PROOF_INDEX.get(node.proofId) : 0;
                openLightbox(idx, nodeProofBtn);
            });
        }

        if (statusEl) statusEl.textContent = t("arch.idleMsg");
        renderSvg();
        return { refresh: () => { renderSvg(); if (statusEl && !statusEl.classList.contains("is-error")) statusEl.textContent = t("arch.idleMsg"); } };
    }

    // =========================================================================
    // 7. EVIDENCE VIEWER COMPONENT (TABBED WINDOW FRAME + THUMBNAIL STRIP)
    // =========================================================================
    const viewers = [];

    function initEvidenceViewers() {
        document.querySelectorAll(".cs-evidence-mount").forEach((mount) => {
            const group = mount.getAttribute("data-viewer");
            const items = PROOFS.filter((p) => p.group === group);
            if (!items.length) return;
            let active = 0;

            function render() {
                mount.replaceChildren();
                const current = items[active];
                const globalIdx = PROOF_INDEX.get(current.id) || 0;

                const box = document.createElement("div");
                box.className = "surface-card cs-ev-window";

                // Window Chrome
                const bar = document.createElement("div");
                bar.className = "cs-ev-bar";
                const dots = document.createElement("div");
                dots.className = "cs-term-dots";
                dots.setAttribute("aria-hidden", "true");
                dots.innerHTML = "<span></span><span></span><span></span>";
                const title = document.createElement("span");
                title.className = "cs-ev-title mono";
                title.textContent = current.cmd;
                const zoomBtn = document.createElement("button");
                zoomBtn.type = "button";
                zoomBtn.className = "btn btn-sm btn-primary cs-ev-zoom-btn";
                zoomBtn.innerHTML = `<span aria-hidden="true">&#128269;</span> <span>${t("ev.zoom")}</span>`;
                zoomBtn.addEventListener("click", () => openLightbox(globalIdx, zoomBtn));
                bar.append(dots, title, zoomBtn);

                // Framed Image Stage (single image visible)
                const stageBtn = document.createElement("button");
                stageBtn.type = "button";
                stageBtn.className = "cs-ev-stage";
                stageBtn.setAttribute("aria-label", `${t("ev.zoom")}: ${current.caption[lang]}`);
                stageBtn.append(createProofPicture(current));
                stageBtn.addEventListener("click", () => openLightbox(globalIdx, stageBtn));

                // Caption bar
                const capBar = document.createElement("div");
                capBar.className = "cs-ev-cap";
                const tag = document.createElement("span");
                tag.className = "mono cs-fig-tag";
                tag.textContent = current.tag;
                const capText = document.createElement("p");
                capText.className = "cs-ev-cap-text";
                capText.textContent = current.caption[lang];
                capBar.append(tag, capText);

                // Thumbnail / Tab Switcher Strip
                const strip = document.createElement("div");
                strip.className = "cs-ev-strip";
                strip.setAttribute("role", "tablist");
                items.forEach((item, idx) => {
                    const tab = document.createElement("button");
                    tab.type = "button";
                    tab.setAttribute("role", "tab");
                    tab.setAttribute("aria-selected", String(idx === active));
                    tab.className = idx === active ? "cs-ev-thumb active" : "cs-ev-thumb";
                    tab.setAttribute("aria-label", item.tag);

                    const pic = createProofPicture(item);
                    const lbl = document.createElement("span");
                    lbl.className = "mono cs-ev-thumb-lbl";
                    lbl.textContent = `${String(idx + 1).padStart(2, "0")}`;

                    tab.append(pic, lbl);
                    tab.addEventListener("click", () => {
                        active = idx;
                        render();
                    });
                    strip.append(tab);
                });

                box.append(bar, stageBtn, capBar, strip);
                mount.append(box);
            }

            render();
            viewers.push({ render });
        });
    }

    // =========================================================================
    // 8. DISASTER RECOVERY DRILL STEPPER
    // =========================================================================
    let activeDrillDb = "postgres";
    let activeDrillStep = 0;

    function initDrillStepper() {
        const stepperEl = document.getElementById("cs-dr-stepper");
        const stageEl = document.getElementById("cs-dr-stage");
        const dbTabs = document.querySelectorAll("[data-dr-db]");
        if (!stepperEl || !stageEl) return;

        function renderDrill() {
            dbTabs.forEach((b) => {
                const on = b.getAttribute("data-dr-db") === activeDrillDb;
                b.classList.toggle("active", on);
                b.setAttribute("aria-selected", String(on));
            });

            const drill = DRILLS[activeDrillDb];
            const steps = drill.steps;

            stepperEl.replaceChildren();
            steps.forEach((st, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.setAttribute("role", "tab");
                btn.setAttribute("aria-selected", String(idx === activeDrillStep));
                btn.className = `cs-step-btn ${st.kind === "danger" ? "is-danger" : "is-ok"} ${idx === activeDrillStep ? "active" : ""}`;

                const icon = document.createElement("span");
                icon.className = "cs-step-icon mono";
                icon.setAttribute("aria-hidden", "true");
                icon.textContent = st.kind === "danger" ? "!" : "✓";

                const label = document.createElement("span");
                label.className = "cs-step-label";
                label.textContent = st.title[lang];

                btn.append(icon, label);
                btn.addEventListener("click", () => {
                    activeDrillStep = idx;
                    renderDrill();
                });
                stepperEl.append(btn);
            });

            stageEl.replaceChildren();
            const current = steps[activeDrillStep];
            const proof = PROOFS[PROOF_INDEX.get(current.proofId) || 0];
            const globalIdx = PROOF_INDEX.get(proof.id) || 0;

            const info = document.createElement("div");
            info.className = "cs-drill-info";
            const desc = document.createElement("p");
            desc.className = "cs-drill-desc";
            desc.textContent = current.desc[lang];
            const code = document.createElement("pre");
            code.className = "cs-code-snippet mono";
            code.textContent = "$ " + current.cmd;
            const zoomBtn = document.createElement("button");
            zoomBtn.type = "button";
            zoomBtn.className = "btn btn-sm btn-secondary";
            zoomBtn.textContent = t("dr.openProof");
            zoomBtn.addEventListener("click", () => openLightbox(globalIdx, zoomBtn));
            info.append(desc, code, zoomBtn);

            const shotBtn = document.createElement("button");
            shotBtn.type = "button";
            shotBtn.className = "cs-drill-shot";
            shotBtn.setAttribute("aria-label", `${t("ev.zoom")}: ${proof.caption[lang]}`);
            shotBtn.append(createProofPicture(proof));
            shotBtn.addEventListener("click", () => openLightbox(globalIdx, shotBtn));

            stageEl.append(info, shotBtn);
        }

        dbTabs.forEach((btn) => {
            btn.addEventListener("click", () => {
                activeDrillDb = btn.getAttribute("data-dr-db");
                activeDrillStep = 0;
                renderDrill();
            });
        });

        renderDrill();
        return { refresh: renderDrill };
    }

    // =========================================================================
    // 9. RAM BUDGET VISUALIZER (2 GiB = 2048 MiB, SPRING BAR ANIMATION)
    // =========================================================================
    let ramMode = "actual";
    let selectedContainer = CONTAINERS[0].name;

    function initRamVisualizer() {
        const barEl = document.getElementById("cs-ram-bar");
        const legendEl = document.getElementById("cs-ram-legend");
        const detailEl = document.getElementById("cs-ram-detail");
        const totalEl = document.getElementById("cs-ram-total");
        const tbodyEl = document.getElementById("cs-ram-tbody");
        const modeBtns = document.querySelectorAll("[data-ram-mode]");
        if (!barEl || !detailEl) return;

        const segSprings = CONTAINERS.map((c) => ({ v: c.actualMb, vel: 0, target: c.actualMb }));
        let raf = 0;
        let last = 0;
        let segEls = [];

        function updateDetail() {
            const c = CONTAINERS.find((x) => x.name === selectedContainer) || CONTAINERS[0];
            detailEl.replaceChildren();
            const badge = document.createElement("span");
            badge.className = "cs-ram-dot";
            badge.style.backgroundColor = c.color;
            const title = document.createElement("strong");
            title.className = "mono";
            title.textContent = c.name;
            const stats = document.createElement("span");
            stats.className = "mono cs-ram-stat";
            stats.textContent = `limit: ${c.limitMb} MiB · actual: ${c.actualMb} MiB`;
            const opt = document.createElement("span");
            opt.className = "cs-ram-opt";
            opt.textContent = `· ${c.opt[lang]}`;
            detailEl.append(badge, title, stats, opt);
        }

        function applyBarWidths() {
            const denom = ramMode === "actual" ? 2048 : 2560;
            CONTAINERS.forEach((c, idx) => {
                if (segEls[idx]) {
                    const pct = Math.max(0.8, (segSprings[idx].v / denom) * 100);
                    segEls[idx].style.width = `${pct.toFixed(2)}%`;
                    segEls[idx].classList.toggle("is-selected", c.name === selectedContainer);
                }
            });
        }

        function stepRam(now) {
            const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
            last = now;
            let moving = false;
            segSprings.forEach((s) => {
                const force = (s.target - s.v) * 190;
                const accel = force - s.vel * 22;
                s.vel += accel * dt;
                s.v += s.vel * dt;
                if (Math.abs(s.target - s.v) < 0.25 && Math.abs(s.vel) < 0.5) {
                    s.v = s.target;
                    s.vel = 0;
                } else {
                    moving = true;
                }
            });
            applyBarWidths();
            if (moving) raf = requestAnimationFrame(stepRam);
            else raf = 0;
        }

        function setMode(nextMode) {
            ramMode = nextMode;
            modeBtns.forEach((b) => {
                const on = b.getAttribute("data-ram-mode") === ramMode;
                b.classList.toggle("active", on);
                b.setAttribute("aria-selected", String(on));
            });
            if (totalEl) {
                totalEl.textContent = ramMode === "actual" ? t("ram.actualSummary") : t("ram.limitSummary");
            }
            CONTAINERS.forEach((c, idx) => {
                segSprings[idx].target = ramMode === "actual" ? c.actualMb : c.limitMb;
                if (reducedMotionQuery.matches) {
                    segSprings[idx].v = segSprings[idx].target;
                    segSprings[idx].vel = 0;
                }
            });
            if (reducedMotionQuery.matches) {
                applyBarWidths();
            } else if (!raf) {
                last = performance.now();
                raf = requestAnimationFrame(stepRam);
            }
        }

        barEl.replaceChildren();
        if (legendEl) legendEl.replaceChildren();
        segEls = CONTAINERS.map((c) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cs-ram-seg";
            btn.style.backgroundColor = c.color;
            btn.setAttribute("aria-label", `${c.name}: limit ${c.limitMb} MiB, actual ${c.actualMb} MiB`);
            btn.addEventListener("mouseenter", () => { selectedContainer = c.name; updateDetail(); applyBarWidths(); });
            btn.addEventListener("focus", () => { selectedContainer = c.name; updateDetail(); applyBarWidths(); });
            btn.addEventListener("click", () => { selectedContainer = c.name; updateDetail(); applyBarWidths(); });
            barEl.append(btn);

            if (legendEl) {
                const pill = document.createElement("button");
                pill.type = "button";
                pill.className = "cs-ram-leg-btn mono";
                pill.innerHTML = `<span class="cs-ram-dot" style="background:${c.color}"></span><span>${c.name}</span>`;
                pill.addEventListener("click", () => { selectedContainer = c.name; updateDetail(); applyBarWidths(); });
                legendEl.append(pill);
            }
            return btn;
        });

        modeBtns.forEach((b) => b.addEventListener("click", () => setMode(b.getAttribute("data-ram-mode"))));

        function renderTable() {
            if (!tbodyEl) return;
            tbodyEl.replaceChildren();
            CONTAINERS.forEach((c) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `<td>${c.name}</td><td>${c.limitMb} MiB</td><td>${c.actualMb.toFixed(2)} MiB</td><td class="sans"></td>`;
                tr.querySelector(".sans").textContent = c.opt[lang];
                tbodyEl.append(tr);
            });
        }

        setMode("actual");
        updateDetail();
        renderTable();
        return {
            refresh() {
                setMode(ramMode);
                updateDetail();
                renderTable();
            }
        };
    }

    // =========================================================================
    // 10. LESSONS LEARNED RENDERER
    // =========================================================================
    function renderLessons() {
        const grid = document.getElementById("cs-lessons-grid");
        if (!grid) return;
        grid.replaceChildren();
        LESSONS.forEach((item) => {
            const card = document.createElement("article");
            card.className = "surface-card cs-lesson-card";
            card.innerHTML = `
                <span class="mono cs-fig-tag">${item.tag}</span>
                <dl class="cs-lesson-dl">
                    <dt class="mono">${t("les.prob")}</dt><dd class="p"></dd>
                    <dt class="mono">${t("les.cause")}</dt><dd class="c"></dd>
                    <dt class="mono is-sol">${t("les.sol")}</dt><dd class="s"></dd>
                </dl>`;
            card.querySelector(".p").textContent = item.problem[lang];
            card.querySelector(".c").textContent = item.cause[lang];
            card.querySelector(".s").textContent = item.solution[lang];
            grid.append(card);
        });
    }

    // =========================================================================
    // 11. FULLSCREEN LIGHTBOX (ZOOM / PINCH / PAN / SWIPE / FOCUS TRAP)
    // =========================================================================
    const lbEl = document.getElementById("cs-lightbox");
    const lbBackdrop = document.getElementById("cs-lb-backdrop");
    const lbClose = document.getElementById("cs-lb-close");
    const lbPrev = document.getElementById("cs-lb-prev");
    const lbNext = document.getElementById("cs-lb-next");
    const lbZoomIn = document.getElementById("cs-lb-zoom-in");
    const lbZoomOut = document.getElementById("cs-lb-zoom-out");
    const lbZoomReset = document.getElementById("cs-lb-zoom-reset");
    const lbZoomVal = document.getElementById("cs-lb-zoom-val");
    const lbMedia = document.getElementById("cs-lb-media");
    const lbPic = document.getElementById("cs-lb-picture");
    const lbSourceWebp = document.getElementById("cs-lb-source-webp");
    const lbImg = document.getElementById("cs-lb-img");
    const lbBadge = document.getElementById("cs-lb-badge");
    const lbFile = document.getElementById("cs-lb-file");
    const lbCaption = document.getElementById("cs-lb-caption");
    const lbCounter = document.getElementById("cs-lb-counter");

    let lbIndex = 0;
    let lbTrigger = null;
    let zoom = 1;

    function applyZoom(next) {
        zoom = Math.min(3, Math.max(1, next));
        if (lbPic) {
            lbPic.style.transform = `scale(${zoom.toFixed(2)})`;
            lbPic.classList.toggle("is-zoomed", zoom > 1.01);
        }
        if (lbZoomVal) lbZoomVal.textContent = `${Math.round(zoom * 100)}%`;
    }

    function renderSlide() {
        const proof = PROOFS[lbIndex];
        if (!proof || !lbImg) return;
        const caption = proof.caption[lang] || proof.caption.id;
        if (lbSourceWebp) lbSourceWebp.srcset = `images/vps-lab/${proof.id}.webp`;
        lbImg.src = `images/vps-lab/${proof.id}.jpeg`;
        lbImg.alt = caption;
        lbImg.width = proof.w;
        lbImg.height = proof.h;
        if (lbBadge) lbBadge.textContent = proof.tag;
        if (lbFile) lbFile.textContent = proof.cmd;
        if (lbCaption) lbCaption.textContent = caption;
        if (lbCounter) lbCounter.textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(PROOFS.length).padStart(2, "0")}`;
        applyZoom(mobileQuery.matches ? 1.5 : 1);
        if (lbMedia) lbMedia.scrollTo(0, 0);
    }

    function openLightbox(idx, trigger) {
        if (!lbEl) return;
        lbIndex = (idx + PROOFS.length) % PROOFS.length;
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
        applyZoom(1);
        if (lbImg) lbImg.removeAttribute("src");
        if (lbTrigger && typeof lbTrigger.focus === "function") {
            lbTrigger.focus({ preventScroll: true });
        }
    }

    function initLightboxControls() {
        if (lbClose) lbClose.addEventListener("click", closeLightbox);
        if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
        if (lbPrev) lbPrev.addEventListener("click", () => { lbIndex = (lbIndex - 1 + PROOFS.length) % PROOFS.length; renderSlide(); });
        if (lbNext) lbNext.addEventListener("click", () => { lbIndex = (lbIndex + 1) % PROOFS.length; renderSlide(); });
        if (lbZoomIn) lbZoomIn.addEventListener("click", () => applyZoom(zoom + 0.35));
        if (lbZoomOut) lbZoomOut.addEventListener("click", () => applyZoom(zoom - 0.35));
        if (lbZoomReset) lbZoomReset.addEventListener("click", () => applyZoom(1));

        if (lbEl) {
            lbEl.addEventListener("keydown", (e) => {
                if (e.key === "Escape") {
                    e.preventDefault();
                    closeLightbox();
                } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    lbIndex = (lbIndex - 1 + PROOFS.length) % PROOFS.length;
                    renderSlide();
                } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    lbIndex = (lbIndex + 1) % PROOFS.length;
                    renderSlide();
                } else if (e.key === "Tab") {
                    const focusable = Array.from(lbEl.querySelectorAll("button:not([disabled])")).filter((el) => el.offsetParent !== null);
                    if (!focusable.length) return;
                    const first = focusable[0], last = focusable[focusable.length - 1];
                    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
                }
            });
        }

        // Touch swipe (when not zoomed) + two-finger pinch-zoom on media
        if (lbMedia) {
            let touchStartX = 0, touchStartY = 0, pinchDist0 = 0, pinchZoom0 = 1;
            lbMedia.addEventListener("touchstart", (e) => {
                if (e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchStartY = e.touches[0].clientY;
                } else if (e.touches.length === 2) {
                    pinchDist0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
                    pinchZoom0 = zoom;
                }
            }, { passive: true });

            lbMedia.addEventListener("touchmove", (e) => {
                if (e.touches.length === 2 && pinchDist0 > 0) {
                    const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
                    applyZoom(pinchZoom0 * (dist / pinchDist0));
                }
            }, { passive: true });

            lbMedia.addEventListener("touchend", (e) => {
                if (zoom <= 1.05 && e.changedTouches.length === 1 && e.touches.length === 0) {
                    const dx = e.changedTouches[0].clientX - touchStartX;
                    const dy = e.changedTouches[0].clientY - touchStartY;
                    if (Math.abs(dx) > 54 && Math.abs(dy) < 50) {
                        lbIndex = dx < 0 ? (lbIndex + 1) % PROOFS.length : (lbIndex - 1 + PROOFS.length) % PROOFS.length;
                        renderSlide();
                    }
                }
                pinchDist0 = 0;
            }, { passive: true });
        }
    }

    // =========================================================================
    // 12. LANGUAGE SWITCHER & BOOTSTRAP
    // =========================================================================
    let archCtrl = null, drillCtrl = null, ramCtrl = null;

    function applyLanguage(next) {
        lang = I18N_CS[next] ? next : "id";
        document.documentElement.lang = lang;
        try { localStorage.setItem("fawwaz-lang", lang); } catch (e) {}

        const dict = I18N_CS[lang];
        document.querySelectorAll("[data-cs-i18n]").forEach((el) => {
            const key = el.getAttribute("data-cs-i18n");
            if (dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll("[data-cs-i18n-aria]").forEach((el) => {
            const key = el.getAttribute("data-cs-i18n-aria");
            if (dict[key]) el.setAttribute("aria-label", dict[key]);
        });
        document.querySelectorAll("[data-cs-lang]").forEach((btn) => {
            const active = btn.getAttribute("data-cs-lang") === lang;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        if (archCtrl) archCtrl.refresh();
        viewers.forEach((v) => v.render());
        if (drillCtrl) drillCtrl.refresh();
        if (ramCtrl) ramCtrl.refresh();
        renderLessons();
        if (lbEl && !lbEl.hidden) renderSlide();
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

        initMiniTerminal();
        initKpiCounters();
        initScrollSpy();
        archCtrl = initArchitecture();
        initEvidenceViewers();
        drillCtrl = initDrillStepper();
        ramCtrl = initRamVisualizer();
        initLightboxControls();
        applyLanguage(lang);
    });
})();
