/**
 * data.js — Sumber data tunggal untuk portofolio git-graph Fawwaz Fadel Rahman.
 *
 * Cara menambah pencapaian baru:
 * Tambahkan satu objek baru ke array `commits` (urut dari yang paling terbaru di atas).
 * Field `branch` harus salah satu dari: "project", "experience", atau "certificate".
 *
 * Catatan kejujuran data:
 * Field bernilai `null` berarti tanggal/link tersebut belum tersedia atau belum dikonfirmasi,
 * sehingga tidak dikarang dan tidak ditampilkan sebagai link mati.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Fawwaz Fadel Rahman",
    handle: "fawwaz.sh",
    headline:
      "Membangun infrastruktur Linux, server Docker, dan otomatisasi yang stabil, sekaligus memahami alur pengembangan web dari kode hingga produksi.",
    shortSummary:
      "Cloud & DevOps Engineer dengan pemahaman web development. Terbiasa mengelola server Linux, Docker Compose, reverse proxy TLS, monitoring Prometheus/Grafana, dan pipeline otomatisasi n8n. Pemegang sertifikasi AWS Certified Cloud Practitioner.",
    avatar: {
      webp: "images/fawwaz-400.webp",
      fallback: "images/fawwaz.jpg",
      alt: "Foto Fawwaz Fadel Rahman"
    },
    location: null, // Belum dicantumkan
    availability: "Terbuka untuk peluang Cloud, DevOps, dan Web Engineering.",
    // Taruh file cv.pdf di root repo lalu ubah nilai di bawah menjadi "cv.pdf"
    cvUrl: null,
    cvNote: "File CV PDF belum ditambahkan ke repositori.",
    contacts: [
      {
        id: "github",
        label: "GitHub",
        value: "@Fawwazfara",
        url: "https://github.com/Fawwazfara"
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        value: "fawwaz-fadel-rahman",
        url: "https://www.linkedin.com/in/fawwaz-fadel-rahman-430360310/"
      },
      {
        id: "instagram",
        label: "Instagram",
        value: "@wwaz.py",
        url: "https://www.instagram.com/wwaz.py"
      }
      // Email belum tersedia — tambahkan objek { id: "email", label: "Email", value: "...", url: "mailto:..." }
    ]
  },

  branches: [
    {
      id: "project",
      label: "Project",
      colorVar: "--branch-project",
      lane: 0
    },
    {
      id: "experience",
      label: "Pengalaman",
      colorVar: "--branch-exp",
      lane: 1
    },
    {
      id: "certificate",
      label: "Sertifikat",
      colorVar: "--branch-cert",
      lane: 2
    }
  ],

  /**
   * Daftar skill untuk baris filter cepat dan tampilan Versi ringkas.
   * Tidak memakai progress bar atau angka persentase subjektif.
   */
  skillGroups: [
    {
      name: "Cloud & Linux",
      items: ["AWS", "Linux", "Networking", "UFW & Fail2ban"]
    },
    {
      name: "Container & Reverse Proxy",
      items: ["Docker", "Docker Compose", "Kubernetes", "Nginx", "Caddy 2", "Certbot TLS", "Microservices"]
    },
    {
      name: "CI/CD & Otomatisasi",
      items: ["Jenkins", "n8n", "OAuth2", "Argo CD (next)", "Flux CD (next)", "GitHub Actions (belajar)", "Terraform (belajar)", "Ansible (belajar)"]
    },
    {
      name: "Data & Observability",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prometheus", "Grafana", "cAdvisor", "Node Exporter"]
    },
    {
      name: "Scripting & Web",
      items: ["Bash", "Python", "Git", "HTML5", "CSS3", "JavaScript", "Vercel"]
    }
  ],

  /**
   * Urutan commit: dari yang terbaru di atas.
   * Catatan: Tanggal selesai 4 proyek di bawah belum dikonfirmasi oleh pemilik portofolio,
   * sehingga `date` sengaja diset `null` (urutan sementara mengikuti riwayat git repositori ini).
   */
  commits: [
    {
      id: "n8n-post-content",
      hash: "n8n026a",
      branch: "project",
      featured: true,
      date: null,
      dateNote: "Tanggal selesai belum dikonfirmasi",
      title: "Multi-Platform Short-Video Auto-Upload Pipeline (n8n)",
      message:
        "Merancang pipeline n8n 26 node di balik Caddy 2 auto-HTTPS untuk mengunggah video pendek bilingual setiap pukul 07:00 WIB ke YouTube Shorts, Instagram Reels, dan TikTok.",
      role: "Merancang arsitektur Docker Compose, konfigurasi reverse proxy Caddy 2, alur 26 node n8n, manajemen token OAuth2, dan skrip pembersihan file sementara.",
      problem:
        "Unggah manual video pendek lintas 3 platform menyita waktu dan rawan dobel upload. Selain itu, Meta menolak tautan Google Drive, TikTok mewajibkan domain HTTPS terverifikasi serta rotasi token 24 jam, dan n8n membatasi akses file lokal.",
      solution:
        "Men-deploy n8n di VPS Linux dengan Caddy 2 (Let's Encrypt otomatis + rute statis read-only /media/* tanpa directory listing). Memisahkan status YT_Status, IG_Status, dan TT_Status di Google Sheets agar retry bersifat idempotent, memutar access token TikTok otomatis ke tab privat, serta membatasi akses file dengan cron pembersihan > 2 jam.",
      result:
        "Berjalan terjadwal setiap hari pukul 07:00 WIB tanpa unggah ganda saat satu platform diulang. Teruji live ke YouTube Shorts, Instagram Reels (System User Token permanen), dan TikTok API v2 Inbox/Draft tanpa hardcoded secrets.",
      skills: [
        "n8n",
        "Docker",
        "Docker Compose",
        "Caddy 2",
        "OAuth2",
        "Linux",
        "Google Drive & Sheets"
      ],
      links: {
        demo: null,
        github: "https://github.com/Fawwazfara/n8n-post-content",
        caseStudy: "n8n-pipeline.html"
      },
      screenshots: [
        {
          webp: "images/n8n-post-content/02-workflow-execution-green.webp",
          fallback: "images/n8n-post-content/02-workflow-execution-green.jpeg",
          alt: "Eksekusi live workflow n8n berjalan hijau di ketiga cabang platform",
          caption: "Eksekusi live: cabang YouTube otomatis dilewati karena sudah terunggah, sementara Instagram dan TikTok sukses."
        },
        {
          webp: "images/n8n-post-content/01-workflow-published.webp",
          fallback: "images/n8n-post-content/01-workflow-published.jpeg",
          alt: "Canvas workflow n8n 26 node yang telah dipublikasikan",
          caption: "Canvas workflow n8n 26 node dengan jadwal harian 07:00 WIB dan cabang paralel YT, IG, TikTok."
        },
        {
          webp: "images/n8n-post-content/03-tiktok-domain-verified.webp",
          fallback: "images/n8n-post-content/03-tiktok-domain-verified.jpeg",
          alt: "Verifikasi kepemilikan URL prefix Caddy di TikTok for Developers",
          caption: "Status Verified untuk rute URL prefix Caddy /media/ di portal TikTok for Developers."
        },
        {
          webp: "images/n8n-post-content/04-tiktok-api-ok.webp",
          fallback: "images/n8n-post-content/04-tiktok-api-ok.jpeg",
          alt: "Respons sukses TikTok API v2 Inbox/Draft",
          caption: "Respons code: ok dari TikTok API v2 dengan publish_id via PULL_FROM_URL."
        },
        {
          webp: "images/n8n-post-content/05-instagram-reel-live.webp",
          fallback: "images/n8n-post-content/05-instagram-reel-live.jpeg",
          alt: "Bukti Instagram Reel tayang otomatis melalui Meta Graph API",
          caption: "Instagram Reel EP02 terbit otomatis lewat Meta Graph API v21.0."
        },
        {
          webp: "images/n8n-post-content/06-youtube-studio-proof.webp",
          fallback: "images/n8n-post-content/06-youtube-studio-proof.jpeg",
          alt: "Bukti unggahan otomatis di YouTube Studio",
          caption: "Unggahan otomatis tercatat di YouTube Studio (26 Des 2026) bersama 1.089 tayangan channel."
        }
      ]
    },
    {
      id: "reverse-proxy-simulation",
      hash: "vps12c4",
      branch: "project",
      featured: true,
      date: null,
      dateNote: "Tanggal selesai belum dikonfirmasi",
      title: "VPS Multi-App Reverse Proxy, Hardening & Observability",
      message:
        "Menyatukan 12 container (Laravel, Node.js, Go, 3 database, Redis, Prometheus, Grafana) di VPS 2 GiB RAM dengan isolasi 5 jaringan internal dan TLS otomatis.",
      role: "Merancang topologi jaringan Docker, hardening VPS Linux (UFW, Fail2ban, SSH key), konfigurasi Nginx + Certbot TLS, uji backup-restore database, dan dashboard observability.",
      problem:
        "Menjalankan 3 aplikasi web, 3 engine database, Redis cache, dan stack monitoring di VPS 2 vCPU / 2 GiB RAM rawan kehabisan memori (OOM), ekspos port database, brute-force SSH, dan kendala cAdvisor membaca runtime containerd.",
      solution:
        "Memasang gerbang Nginx default-deny (HTTP 301 ke HTTPS TLSv1.2/1.3, tolak host asing dengan kode 444) di belakang UFW (port 22, 80, 443) dan Fail2ban. Mengisolasi database ke 5 jaringan Docker internal: true, memberi batas mem_limit dan tuning engine (InnoDB 128M, WiredTiger 0.25GB, Redis LRU 64MB), serta mengarahkan cAdvisor ke socket containerd namespace moby.",
      result:
        "12 container berjalan bersamaan dengan RAM 806 MiB / 1.9 GiB (~42%), CPU rata-rata ~6.3%, IP brute-force SSH terbanned otomatis oleh Fail2ban, isolasi jaringan memblokir akses lintas service, dan seluruh drill DROP & restore pada 3 database berhasil.",
      skills: [
        "Linux",
        "Docker",
        "Docker Compose",
        "Nginx",
        "Certbot TLS",
        "UFW & Fail2ban",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "Prometheus",
        "Grafana",
        "cAdvisor",
        "Node Exporter"
      ],
      links: {
        demo: null,
        github: "https://github.com/Fawwazfara/reverse-proxy-simulation",
        caseStudy: "vps-lab.html",
        articles: [
          { label: "Artikel LinkedIn: Part 1 (Nginx, TLS & Hardening)", url: "https://lnkd.in/p/eHPPtraw" },
          { label: "Artikel LinkedIn: Part 2 (Isolasi DB, Redis & Backup)", url: "https://lnkd.in/p/eRaKpfvY" },
          { label: "Artikel LinkedIn: Part 3 (Prometheus, Grafana & Tuning)", url: "https://lnkd.in/p/gwu56-pT" }
        ]
      },
      screenshots: [
        {
          webp: "images/vps-lab/obs-grafana-node-exporter.webp",
          fallback: "images/vps-lab/obs-grafana-node-exporter.jpeg",
          alt: "Dashboard Grafana Node Exporter menunjukkan pemakaian RAM 42 persen",
          caption: "Dashboard Grafana Node Exporter: RAM 806 MiB / 1.9 GiB (42%) dan CPU 6.3%."
        },
        {
          webp: "images/vps-lab/obs-docker-stats-final.webp",
          fallback: "images/vps-lab/obs-docker-stats-final.jpeg",
          alt: "Output docker stats 12 container berjalan bersamaan",
          caption: "12 container berjalan stabil di bawah batas mem_limit pada VPS 2 GiB."
        },
        {
          webp: "images/vps-lab/edge-https-padlock.webp",
          fallback: "images/vps-lab/edge-https-padlock.jpeg",
          alt: "Sertifikat HTTPS Let's Encrypt aktif pada browser",
          caption: "TLS Let's Encrypt aktif di Nginx Reverse Proxy untuk akses subdomain HTTPS."
        },
        {
          webp: "images/vps-lab/hardening-ufw-status.webp",
          fallback: "images/vps-lab/hardening-ufw-status.jpeg",
          alt: "Status firewall UFW hanya membuka port 22, 80, dan 443",
          caption: "Firewall UFW hanya membuka port 22, 80, dan 443/tcp."
        },
        {
          webp: "images/vps-lab/data-iso-postgres.webp",
          fallback: "images/vps-lab/data-iso-postgres.jpeg",
          alt: "Bukti isolasi container nginx-proxy dari postgres",
          caption: "Container nginx-proxy tidak dapat me-resolve maupun mengakses PostgreSQL di jaringan internal."
        },
        {
          webp: "images/vps-lab/dr-mysql-drop-restore.webp",
          fallback: "images/vps-lab/dr-mysql-drop-restore.jpeg",
          alt: "Uji pemulihan MySQL setelah simulasi DROP TABLE",
          caption: "Drill DROP TABLE MySQL dilanjutkan pemulihan bersih dari arsip backup gzip."
        }
      ]
    },
    {
      id: "jenkinsfile-generator",
      hash: "jnk4stp",
      branch: "project",
      featured: true,
      date: null,
      dateNote: "Tanggal selesai belum dikonfirmasi",
      title: "Self-Service Jenkinsfile Generator",
      message:
        "Membuat aplikasi web wizard 4 langkah tanpa backend untuk menyusun Jenkinsfile, Dockerfile, dan gitleaks.toml berbasis Jenkins Shared Library.",
      role: "Merancang alur wizard 4 langkah, menulis generator Groovy/Jenkinsfile di sisi klien (HTML, CSS, JavaScript), dan memublikasikan aplikasi ke Vercel.",
      problem:
        "Menulis Jenkinsfile secara manual untuk proyek Laravel, Node.js, dan Go dengan standar keamanan DevSecOps serta konfigurasi Docker rawan kesalahan sintaks dan memperlambat setup CI/CD.",
      solution:
        "Membangun antarmuka wizard tanpa dependensi eksternal dengan preset skala MVP hingga Enterprise, opsi Gitleaks, Trivy CVE scan, Hadolint, Docker Buildx, serta pratinjau stage flow real-time dan ekspor langsung.",
      result:
        "Mempercepat penyusunan konfigurasi pipeline Jenkins berstandar DevSecOps melalui salin/unduh sekali klik dan sudah berjalan live di Vercel.",
      skills: ["Jenkins", "Docker", "JavaScript", "HTML5", "CSS3", "Vercel"],
      links: {
        demo: "https://jenkinsfile-generator.vercel.app/",
        github: "https://github.com/Fawwazfara/jenkinsFile-generator",
        caseStudy: null
      },
      screenshots: [] // Screenshot lokal belum tersedia
    },
    {
      id: "aws-ccp-cert",
      hash: "clf7ebc",
      branch: "certificate",
      featured: false,
      date: "4 Agu 2026",
      expiry: "4 Agu 2029",
      title: "AWS Certified Cloud Practitioner",
      message:
        "Lulus ujian sertifikasi resmi Amazon Web Services (AWS) untuk fondasi arsitektur, keamanan, layanan inti, dan model operasional cloud.",
      issuer: "Amazon Web Services (AWS)",
      validationId: "7ebc4ecc7d044e519d00e1e18565bc2b",
      verifyUrl: "https://aws.amazon.com/verification",
      certificatePdf: "AWS%20Certified%20Cloud%20Practitioner%20certificate%20(1).pdf",
      skills: ["AWS", "Cloud Architecture", "Cloud Security"],
      summary:
        "Memvalidasi pemahaman fundamental arsitektur cloud AWS, konsep keamanan bersama, layanan inti (compute, storage, networking, database), dan operasional cloud. Berlaku 4 Agustus 2026 hingga 4 Agustus 2029."
    },
    {
      id: "aws-restart",
      hash: "rst2026",
      branch: "experience",
      featured: false,
      date: "Jun 2026 – Sekarang",
      organization: "AWS re/Start Program",
      roleTitle: "Cloud Computing Intensive Training",
      title: "AWS re/Start Program",
      message:
        "Mengikuti pelatihan intensif cloud computing yang mencakup administrasi Linux, Python, jaringan, keamanan cloud, basis data relasional, dan layanan inti AWS.",
      description:
        "Program pelatihan intensif untuk kesiapan operasional cloud: praktik langsung administrasi server Linux, skrip otomasi Python, konfigurasi jaringan, dasar keamanan cloud, pengelolaan basis data relasional, serta penggunaan layanan inti AWS.",
      skills: ["AWS", "Linux", "Python", "Networking", "Relational DB"]
    },
    {
      id: "teknisi-internship",
      hash: "int2025",
      branch: "experience",
      featured: false,
      date: "2025",
      dateNote: "Bulan mulai/selesai dan nama tempat magang belum dicantumkan",
      organization: null,
      roleTitle: "Hardware & Network Support",
      title: "Teknisi Komputer dan Printer (Internship)",
      message:
        "Menangani perbaikan perangkat keras komputer dan printer, perawatan berkala, serta troubleshooting jaringan dasar di lingkungan operasional.",
      description:
        "Pengalaman langsung di lapangan menangani perakitan, diagnosis kerusakan perangkat keras komputer dan printer, pemeliharaan rutin, serta pemecahan masalah jaringan dasar.",
      skills: ["Troubleshooting", "Maintenance", "Networking"]
    },
    {
      id: "infak-management-system",
      hash: "infak01",
      branch: "project",
      featured: false,
      date: null,
      dateNote: "Tanggal selesai, repo GitHub, dan link demo belum tersedia",
      title: "Infak Management System",
      message:
        "Membangun aplikasi web pencatatan dan rekapitulasi kas infak untuk mendukung transparansi operasional Masjid dan Madrasah Assajjad.",
      role: "Membangun antarmuka formulir input, validasi transaksi, perhitungan saldo, dan tampilan laporan keuangan berbasis web.",
      problem:
        "Pencatatan kas dan laporan infak manual menyulitkan rekapitulasi rutin serta keterbukaan informasi kepada jamaah dan pengurus Masjid/Madrasah Assajjad.",
      solution:
        "Merancang aplikasi web terstruktur dengan formulir pencatatan pemasukan, pengelompokan transaksi, serta ringkasan laporan operasional yang mudah dibaca.",
      result:
        "Membantu kerapian administrasi pencatatan dan penyajian laporan dana operasional Masjid dan Madrasah Assajjad.",
      skills: ["HTML5", "CSS3", "JavaScript"],
      links: {
        demo: null,
        github: null,
        caseStudy: null
      },
      screenshots: [] // Screenshot lokal belum tersedia
    }
  ]
};
