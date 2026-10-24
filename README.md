# beasiswa-sasayang 💖

> **SASA'S STUDY HUB** — Direktori & platform kurasi interaktif beasiswa pascasarjana (S2) kelas dunia dengan spesialisasi **Design Experience (UX/UI Design, Interaction Design / IxD, Human-Computer Interaction / HCI, dan Service Design)** untuk Sasayang di 6 negara destinasi:
1. **🇰🇷 Korea Selatan** (GKS, KAIST, SNU, Hongik IDAS, UNIST)
2. **🇯🇵 Jepang** (MEXT, Keio KMD, UTokyo GSII, Kyushu University, Tsukuba)
3. **🇭🇺 Hungaria** (Stipendium Hungaricum, MOME Budapest, BME, ELTE)
4. **🇪🇺 Uni Eropa / Multi-Country** (Erasmus Mundus SDSI, TU Delft DfI, Umeå UID, PoliMi DID, Aalto University)
5. **🇷🇺 Rusia** (Open Doors Olympiad, HSE Art & Design, ITMO Multimedia, Skoltech)
6. **🇲🇾 Malaysia** (MIS MOHE, Universiti Malaya, USM Penang, MMU Cyberjaya, Taylor's University, UTM)

---

## 🎨 Karakteristik Desain (Neobrutalism)
- **Bold Outlines & Hard Shadows:** Border hitam tebal `3px - 4px` dengan bayangan tajam tanpa blur (`box-shadow: 5px 5px 0px #000`).
- **Palet Warna Neobrutalist:** Kuning sitrun (`#FFE600`), Coral/Merah muda berani (`#FF5376`), Sian elektrik (`#00F0FF`), Hijau mint neon (`#05FFA1`), dan Lavender (`#C49BFF`).
- **Tipografi:** Kombinasi *Space Grotesk* (Display/Heading), *Plus Jakarta Sans* (Body/Keterbacaan UX), dan *JetBrains Mono* (Tag/Badge/Data metrik).
- **Audio Feedback / Haptic:** Sintesis audio berbasis Web Audio API untuk efek klik taktil retro saat tombol ditekan (bisa dinyalakan/dimatikan kapan saja).

---

## ⚡ Fitur Utama & Interaktivitas
1. **Filter Negara & Cakupan Finansial:**
   - Filter pill instan dengan flag emoji dan counter beasiswa aktual.
   - Pilihan beasiswa: Full Ride (Gratis kuliah 100% + Uang saku bulanan) dan Partial/Tuition Waiver.
2. **Pencarian Real-Time (Instant Search):**
   - Cari berdasarkan nama kampus, jurusan, kota, atau kata kunci teknologi (misal: *KAIST*, *MOME*, *HCI*, *VR/AR*, *Service Design*).
3. **Detail Modal Drawer:**
   - Membuka spesifikasi lengkap program: Cakupan manfaat finansial, timeline & deadline, syarat dokumen, bahasa pengantar, dan **panduan portofolio khusus UX** dari masing-masing universitas.
4. **Alat Perbandingan Matriks (Side-by-Side Comparison):**
   - Pilih hingga 3 program beasiswa, floating dock akan muncul di bawah, dan buka tabel perbandingan langsung parameter IPK, IELTS, uang saku, dan kurikulum.
5. **Sistem Bookmark (Simpan Beasiswa):**
   - Simpan program favorit langsung di browser menggunakan `localStorage` dengan badge counter di navbar.
6. **Masterclass Portofolio UX (5 Pilar):**
   - Panduan terstruktur menyusun portofolio S2 luar negeri yang menekankan riset pengguna nyata, usability testing, etika desain, dan prototipe interaktif.
7. **Kalender & Timeline Tahunan:**
   - Visualisasi jadwal intake per kuartal (Q1 - Q4) agar tidak melewatkan tanggal krusial beasiswa.

---

## 🚀 Cara Menjalankan Lokal
Cukup jalankan server lokal sederhana:
```bash
cd /Users/aditya/Life/Pekerjaan/Sasa/beasiswa
python3 -m http.server 8088
```
Lalu buka di browser:
👉 `http://localhost:8088/`
