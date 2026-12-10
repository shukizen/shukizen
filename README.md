<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg" />
  <img alt="Hatta Pramana Syahputra - Full-Stack Web, Analisis Data, dan Pengembangan Mobile" src="./assets/banner-light.svg" width="100%" />
</picture>

<p align="center">
  <a href="https://github.com/shukizen?tab=repositories"><strong>Semua Repositori</strong></a> &nbsp;·&nbsp;
  <a href="https://kix-era-new.vercel.app"><strong>Live Demo KixEra</strong></a> &nbsp;·&nbsp;
  <a href="https://www.instagram.com/httaps/"><strong>Instagram @httaps</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/shukizen/shukizen"><strong>Source Profil</strong></a>
</p>

Saya **Hatta Pramana Syahputra**, berdomisili di Yogyakarta. Saya membangun aplikasi web full-stack, sistem backend, dashboard analisis data, dan aplikasi Android menggunakan **Next.js, TypeScript, PHP (Laravel & CodeIgniter), Python, serta Kotlin**.

---

## Proyek Pilihan

> Klik setiap proyek di bawah untuk membuka detail fitur, stack, dan tautan langsung.

<details open>
  <summary><strong>JCPWebSolutions</strong> · Situs company profile, katalog layanan, dan panel admin (Next.js 16)</summary>
  <br />
  <ul>
    <li>Situs marketing resmi PT Jogja Creative Production lengkap dengan halaman layanan dinamis (<code>/layanan/[slug]</code>), sitemap, dan konfigurasi SEO.</li>
    <li>Dilengkapi panel admin terproteksi (<code>/admin/login</code>), endpoint API internal, ORM Prisma dengan SQLite, serta deployment container Docker.</li>
  </ul>
  <p>
    <code>Next.js 16</code> <code>React 19</code> <code>TypeScript</code> <code>Tailwind CSS</code> <code>Prisma</code> <code>SQLite</code> <code>Docker</code>
  </p>
  <p>
    <a href="https://github.com/shukizen/Company-Profile"><img alt="Lihat Repositori Company-Profile" src="https://img.shields.io/badge/Lihat_Repositori-161B22?style=flat-square&logo=github&logoColor=white" /></a>
  </p>
</details>

<details>
  <summary><strong>KixEra POS</strong> · Platform manajemen &amp; kasir shoe laundry multi-role (CodeIgniter 3 · Live Demo)</summary>
  <br />
  <ul>
    <li>Workspace terpisah untuk 3 peran: <strong>Super Admin</strong> (monitoring, manajemen user, paket langganan, backup/restore, tiket helpdesk), <strong>Pemilik Outlet</strong>, dan <strong>Karyawan</strong>.</li>
    <li>Integrasi pembayaran <strong>Midtrans Snap</strong>, grafik analitik interaktif <strong>Chart.js</strong> (mode gelap &amp; terang), serta ekspor laporan PDF/Excel.</li>
  </ul>
  <p>
    <code>PHP</code> <code>CodeIgniter 3</code> <code>Tailwind CSS v4</code> <code>Chart.js</code> <code>Midtrans Snap</code> <code>Docker</code>
  </p>
  <p>
    <a href="https://kix-era-new.vercel.app"><img alt="Buka Live Demo KixEra" src="https://img.shields.io/badge/Buka_Live_Demo-C85A3F?style=flat-square&logo=vercel&logoColor=white" /></a>
    <a href="https://github.com/shukizen/KixEra-New"><img alt="Lihat Repositori KixEra-New" src="https://img.shields.io/badge/Lihat_Repositori-161B22?style=flat-square&logo=github&logoColor=white" /></a>
  </p>
</details>

<details>
  <summary><strong>Segmentasi Pelanggan Produk Virtual</strong> · Analisis RFM &amp; K-Means + dashboard Streamlit (Python)</summary>
  <br />
  <ul>
    <li>Mengolah riwayat pesanan 9 bulan (Agustus 2025 hingga April 2026) menjadi fitur <strong>RFM</strong> (Recency, Frequency, Monetary) lalu mengelompokkan pelanggan dengan <strong>K-Means Clustering</strong> dan reduksi dimensi <strong>PCA</strong>.</li>
    <li>Dilengkapi evaluasi klaster (Silhouette Score &amp; Davies-Bouldin Index) dan dashboard eksplorasi interaktif berbasis Streamlit dan Plotly.</li>
  </ul>
  <p>
    <code>Python</code> <code>Streamlit</code> <code>scikit-learn</code> <code>Plotly</code> <code>Pandas</code> <code>Jupyter Notebook</code>
  </p>
  <p>
    <a href="https://github.com/shukizen/ClusteringProdukVirtual"><img alt="Lihat Repositori ClusteringProdukVirtual" src="https://img.shields.io/badge/Lihat_Repositori-161B22?style=flat-square&logo=github&logoColor=white" /></a>
  </p>
</details>

<details>
  <summary><strong>VulnApp Pentest Lab</strong> · Lab simulasi keamanan OWASP Top 10 (Laravel 13)</summary>
  <br />
  <ul>
    <li>Aplikasi Laravel 13 berbasis SQLite yang dirancang khusus untuk praktik penetration testing lokal mengacu pada <strong>OWASP Top 10 (2021)</strong>.</li>
    <li>Menyertakan akun uji multi-role serta skrip simulasi pengujian (<code>brute_force.sh</code>, <code>generate_payload.php</code>, <code>xss.html</code>) untuk kebutuhan edukasi keamanan web.</li>
  </ul>
  <p>
    <code>Laravel 13</code> <code>PHP 8.3</code> <code>Blade</code> <code>Vite</code> <code>Tailwind CSS</code> <code>OWASP Top 10</code>
  </p>
  <p>
    <a href="https://github.com/shukizen/pent-test-testing-implementasi-sistem"><img alt="Lihat Repositori VulnApp Pentest Lab" src="https://img.shields.io/badge/Lihat_Repositori-161B22?style=flat-square&logo=github&logoColor=white" /></a>
  </p>
</details>

<details>
  <summary><strong>Mental Health App &amp; REST API</strong> · Aplikasi Android Kotlin + backend CodeIgniter</summary>
  <br />
  <ul>
    <li><strong>Aplikasi Android</strong> (<code>BPII-PROJECT</code>): fitur kegiatan harian, pengingat, jadwal, konsultasi psikiater, edukasi gangguan mental, tips, FAQ, dan autentikasi berbasis ViewBinding.</li>
    <li><strong>Backend REST API</strong> (<code>REST_API_MENTAL_HEALTH</code>): layanan API PHP CodeIgniter + MySQL dengan endpoint pengguna, registrasi, gangguan mental, tips, dan psikiater.</li>
  </ul>
  <p>
    <code>Kotlin</code> <code>Android</code> <code>ViewBinding</code> <code>PHP</code> <code>CodeIgniter</code> <code>REST API</code> <code>MySQL</code>
  </p>
  <p>
    <a href="https://github.com/shukizen/BPII-PROJECT"><img alt="Repositori Android App" src="https://img.shields.io/badge/Android_App-161B22?style=flat-square&logo=android&logoColor=3DDC84" /></a>
    <a href="https://github.com/shukizen/REST_API_MENTAL_HEALTH"><img alt="Repositori Backend REST API" src="https://img.shields.io/badge/Backend_REST_API-161B22?style=flat-square&logo=php&logoColor=777BB4" /></a>
  </p>
</details>

<details>
  <summary><strong>Kedai Siap Salah</strong> · Web pemesanan meja (self-ordering) &amp; panel admin (HTML/CSS/JS)</summary>
  <br />
  <ul>
    <li>Alur pemesanan pelanggan berbasis nomor meja: halaman selamat datang, katalog menu, detail item, checkout, pembayaran, hingga riwayat transaksi.</li>
    <li>Panel admin terpisah untuk pengelolaan dashboard, pesanan masuk, menu, meja, analitik, dan pengaturan operasional kedai.</li>
  </ul>
  <p>
    <code>HTML5</code> <code>CSS</code> <code>JavaScript</code>
  </p>
  <p>
    <a href="https://github.com/shukizen/KedaiSiapSalah"><img alt="Lihat Repositori KedaiSiapSalah" src="https://img.shields.io/badge/Lihat_Repositori-161B22?style=flat-square&logo=github&logoColor=white" /></a>
  </p>
</details>

<details>
  <summary><strong>Repositori Lainnya</strong> · Arsip proyek web &amp; tugas kuliah (3 repo)</summary>
  <br />
  <table>
    <thead>
      <tr>
        <th align="left">Repositori</th>
        <th align="left">Ringkasan</th>
        <th align="left">Stack</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="https://github.com/shukizen/RESTORANHALITITAR"><strong>RESTORANHALITITAR</strong></a></td>
        <td>Sistem informasi manajemen restoran: pemesanan, menu, stok bahan, dan laporan penjualan.</td>
        <td><code>PHP</code> <code>CodeIgniter</code> <code>MySQL</code></td>
      </tr>
      <tr>
        <td><a href="https://github.com/shukizen/SISTEM_MANAJEMEN_RESTORAN"><strong>SISTEM_MANAJEMEN_RESTORAN</strong></a></td>
        <td>Aplikasi web pengelolaan stok dan data bahan makanan restoran.</td>
        <td><code>PHP</code> <code>CodeIgniter</code></td>
      </tr>
      <tr>
        <td><a href="https://github.com/shukizen/FP-PPW-PMBAMIKOM"><strong>FP-PPW-PMBAMIKOM</strong></a></td>
        <td>Final project Pemrograman Web: tampilan situs informasi PMB Amikom.</td>
        <td><code>HTML</code> <code>CSS</code> <code>JavaScript</code></td>
      </tr>
    </tbody>
  </table>
</details>

---

## Aktivitas dan Statistik

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shukizen/shukizen/output/stats-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/shukizen/shukizen/output/stats-light.svg" />
  <img alt="Statistik aktivitas GitHub shukizen yang diperbarui otomatis" src="https://raw.githubusercontent.com/shukizen/shukizen/output/stats-light.svg" width="100%" />
</picture>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shukizen/shukizen/output/snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/shukizen/shukizen/output/snake-light.svg" />
  <img alt="Animasi grafik kontribusi GitHub shukizen" src="https://raw.githubusercontent.com/shukizen/shukizen/output/snake-light.svg" width="100%" />
</picture>

---

## Eksplorasi Teknologi

**Web & Frontend**

![Next.js](https://img.shields.io/badge/Next.js-161B22?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-161B22?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-161B22?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-161B22?style=flat-square&logo=tailwindcss&logoColor=06B6D4)
![JavaScript](https://img.shields.io/badge/JavaScript-161B22?style=flat-square&logo=javascript&logoColor=F7DF1E)
![HTML5](https://img.shields.io/badge/HTML5-161B22?style=flat-square&logo=html5&logoColor=E34F26)
![CSS](https://img.shields.io/badge/CSS-161B22?style=flat-square&logo=css&logoColor=60A5FA)

**Backend & Database**

![PHP](https://img.shields.io/badge/PHP-161B22?style=flat-square&logo=php&logoColor=777BB4)
![Laravel](https://img.shields.io/badge/Laravel-161B22?style=flat-square&logo=laravel&logoColor=FF2D20)
![CodeIgniter](https://img.shields.io/badge/CodeIgniter-161B22?style=flat-square&logo=codeigniter&logoColor=EF4223)
![Prisma](https://img.shields.io/badge/Prisma-161B22?style=flat-square&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-161B22?style=flat-square&logo=mysql&logoColor=5FA3D0)
![SQLite](https://img.shields.io/badge/SQLite-161B22?style=flat-square&logo=sqlite&logoColor=4DA3D4)

**Data & Mobile**

![Python](https://img.shields.io/badge/Python-161B22?style=flat-square&logo=python&logoColor=3776AB)
![Streamlit](https://img.shields.io/badge/Streamlit-161B22?style=flat-square&logo=streamlit&logoColor=FF4B4B)
![scikit-learn](https://img.shields.io/badge/scikit--learn-161B22?style=flat-square&logo=scikitlearn&logoColor=F7931E)
![Plotly](https://img.shields.io/badge/Plotly-161B22?style=flat-square&logo=plotly&logoColor=7B93C9)
![Jupyter](https://img.shields.io/badge/Jupyter-161B22?style=flat-square&logo=jupyter&logoColor=F37626)
![Kotlin](https://img.shields.io/badge/Kotlin-161B22?style=flat-square&logo=kotlin&logoColor=7F52FF)
![Android](https://img.shields.io/badge/Android-161B22?style=flat-square&logo=android&logoColor=3DDC84)

**Alat & Deployment**

![Docker](https://img.shields.io/badge/Docker-161B22?style=flat-square&logo=docker&logoColor=2496ED)
![Git](https://img.shields.io/badge/Git-161B22?style=flat-square&logo=git&logoColor=F05032)
![Vite](https://img.shields.io/badge/Vite-161B22?style=flat-square&logo=vite&logoColor=646CFF)
![Vercel](https://img.shields.io/badge/Vercel-161B22?style=flat-square&logo=vercel&logoColor=white)

<details>
  <summary><strong>Lihat pemetaan teknologi ke proyek nyata</strong></summary>
  <br />
  <table>
    <thead>
      <tr>
        <th align="left">Bidang</th>
        <th align="left">Teknologi Utama</th>
        <th align="left">Contoh Proyek</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Web Full-Stack</td>
        <td>Next.js, React, TypeScript, Prisma, Docker</td>
        <td><a href="https://github.com/shukizen/Company-Profile">Company-Profile</a></td>
      </tr>
      <tr>
        <td>Sistem Bisnis &amp; POS</td>
        <td>PHP, CodeIgniter 3, Tailwind CSS, Midtrans, Chart.js</td>
        <td><a href="https://github.com/shukizen/KixEra-New">KixEra-New</a></td>
      </tr>
      <tr>
        <td>Data &amp; Machine Learning</td>
        <td>Python, scikit-learn, Pandas, Plotly, Streamlit</td>
        <td><a href="https://github.com/shukizen/ClusteringProdukVirtual">ClusteringProdukVirtual</a></td>
      </tr>
      <tr>
        <td>Keamanan Aplikasi Web</td>
        <td>Laravel 13, OWASP Top 10, SQLite, Vite</td>
        <td><a href="https://github.com/shukizen/pent-test-testing-implementasi-sistem">VulnApp Pentest Lab</a></td>
      </tr>
      <tr>
        <td>Mobile &amp; REST API</td>
        <td>Kotlin, Android ViewBinding, CodeIgniter, MySQL</td>
        <td><a href="https://github.com/shukizen/BPII-PROJECT">BPII-PROJECT</a> &amp; <a href="https://github.com/shukizen/REST_API_MENTAL_HEALTH">REST_API_MENTAL_HEALTH</a></td>
      </tr>
    </tbody>
  </table>
</details>

---

## Terhubung

Terbuka untuk diskusi dan kolaborasi proyek web, data, maupun mobile.

[![Instagram](https://img.shields.io/badge/Instagram-@httaps-161B22?style=flat-square&logo=instagram&logoColor=E4405F)](https://www.instagram.com/httaps/)
[![GitHub](https://img.shields.io/badge/GitHub-@shukizen-161B22?style=flat-square&logo=github&logoColor=white)](https://github.com/shukizen)
