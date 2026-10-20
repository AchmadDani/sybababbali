---
name: SYABAB Bali Tour & Travel
version: 3.0
locale_default: ar
locales: [ar, en]
direction: { ar: rtl, en: ltr }

colors:
  primary: "#1262B8"
  primary-hover: "#0E4F94"        # turunan dari primary, perlu dicek kontrasnya
  navy: "#10252B"
  gold: "#C49A43"                 # dekoratif saja, lihat aturan kontras
  background: "#FFFFFF"
  surface-soft: "#F4F8FC"
  text: "#10252B"
  text-muted: "#64748B"
  border: "#E2E8F0"
  whatsapp: "#25D366"
  whatsapp-text: "#10252B"        # teks di atas tombol hijau
  focus-ring: "#1262B8"

typography:
  font-arabic: "IBM Plex Sans Arabic, Noto Sans Arabic, sans-serif"
  font-latin: "Inter, Manrope, sans-serif"
  display: { size: 48px, mobile-size: 32px, weight: 700, line-height: 1.15 }
  h1: { size: 40px, mobile-size: 28px, weight: 700, line-height: 1.2 }
  h2: { size: 32px, mobile-size: 24px, weight: 700, line-height: 1.25 }
  h3: { size: 22px, mobile-size: 20px, weight: 600, line-height: 1.35 }
  body: { size: 16px, weight: 400, line-height: 1.6 }
  body-ar: { size: 17px, weight: 400, line-height: 1.85 }
  small: { size: 14px, weight: 400, line-height: 1.5 }
  label: { size: 14px, weight: 600, line-height: 1.4 }

rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 18px
  full: 999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px

shadows:
  card: "0 4px 16px rgba(16, 37, 43, 0.08)"
  float: "0 12px 32px rgba(16, 37, 43, 0.14)"

layout:
  max-width: 1280px
  gutter: { desktop: 48px, tablet: 32px, mobile: 20px }
  breakpoints: { tablet: 768px, desktop: 1100px }

components:
  button-primary:
    background: "{colors.primary}"
    text: "#FFFFFF"
    radius: "{rounded.full}"
    padding: "14px 24px"
    hover: "{colors.primary-hover}"
  button-whatsapp:
    background: "{colors.whatsapp}"
    text: "{colors.whatsapp-text}"
    radius: "{rounded.full}"
    padding: "14px 24px"
  card:
    background: "{colors.background}"
    border: "1px solid {colors.border}"
    radius: "{rounded.lg}"
    shadow: "{shadows.card}"
  floating-panel:
    background: "{colors.background}"
    radius: "{rounded.xl}"
    shadow: "{shadows.float}"
  footer:
    background: "{colors.navy}"
    text: "#FFFFFF"
---

# DESIGN.md — SYABAB Bali Tour & Travel

File ini adalah sumber kebenaran desain untuk landing page SYABAB. Bagian front matter di atas berisi token yang bisa dibaca kode (CSS variables, Tailwind config, atau Figma tokens). Bagian di bawahnya berisi aturan yang harus diikuti saat membangun atau mengubah halaman. Jika ada konflik antara file ini dan referensi visual (screenshot Wanderly), file ini yang menang.

## 1. Tujuan dan Prinsip

Situs ini adalah situs promosi dan pintu masuk pemesanan lewat WhatsApp, bukan sistem booking. Setiap keputusan desain harus menjawab satu dari tiga pertanyaan: apakah pengunjung lebih cepat menemukan layanan, lebih yakin untuk menghubungi, atau lebih mudah membaca harga dan detail?

Prinsip utama:
1. **Foto Bali adalah bintang.** Gambar mengisi ruang besar, UI tetap sederhana.
2. **Putih dulu, biru secukupnya, emas sangat jarang.** Biru untuk aksi, emas untuk aksen kecil.
3. **Arab dulu.** Bahasa default adalah Arab; tata letak, urutan, dan ukuran huruf dirancang untuk RTL sejak awal, bukan dibalik belakangan.
4. **Hanya fakta yang sudah dikonfirmasi.** Tidak ada klaim, badge, atau angka yang belum diverifikasi bisnis.

## 2. Warna

Gunakan token dari front matter. Jangan menulis kode warna langsung di komponen.

| Token | Nilai | Dipakai untuk | Jangan dipakai untuk |
|---|---|---|---|
| `primary` | #1262B8 | Tombol utama, link, state aktif | Latar seluruh section |
| `primary-hover` | #0E4F94 | Hover tombol utama | Teks biasa |
| `navy` | #10252B | Heading, body, footer | Latar tombol |
| `gold` | #C49A43 | Garis pemisah pendek, ikon kecil, ornamen logo | Teks apa pun, tombol, latar besar |
| `background` | #FFFFFF | Latar utama | — |
| `surface-soft` | #F4F8FC | Section selang-seling, panel | Kartu yang butuh kontras tinggi |
| `text-muted` | #64748B | Deskripsi pendukung | Teks di atas latar biru |
| `border` | #E2E8F0 | Garis kartu, pemisah | Sebagai indikator status |
| `whatsapp` | #25D366 | Hanya tombol dan ikon WhatsApp | Tombol non-WhatsApp |

Aturan kontras:
- Semua teks normal minimal rasio 4.5:1 terhadap latarnya. Teks besar (≥24px atau ≥18.66px bold) minimal 3:1.
- Emas tidak boleh dipakai sebagai warna teks karena kontrasnya rendah di atas putih.
- Tombol WhatsApp memakai teks navy, bukan putih, karena putih di atas #25D366 kontrasnya rendah. Jika tim memilih teks putih, gunakan varian hijau yang lebih gelap dan uji ulang kontrasnya.
- Warna token di atas adalah titik awal. Validasi terhadap logo final sebelum launch.

## 3. Tipografi

- Arab: IBM Plex Sans Arabic, cadangan Noto Sans Arabic.
- Latin: Inter, cadangan Manrope.
- Heading bold dan jelas. Satu frasa pendek boleh memakai gaya aksen (misalnya miring atau serif), tetapi hanya di hero atau judul section utama, dan tidak boleh mengorbankan keterbacaan.
- Teks Arab memakai `line-height` lebih besar (lihat `body-ar`). Harakat dan sambungan huruf tidak boleh terpotong.
- Panjang baris body 60–75 karakter. Di mobile, rata kiri (LTR) atau rata kanan (RTL) saja; jangan justify.
- Angka harga memakai `font-variant-numeric: tabular-nums` agar sejajar antarkartu.

## 4. Layout dan Spasi

- Konten maksimal 1280px, berpusat, dengan gutter sesuai `layout.gutter`.
- Spasi antarsection desktop minimal `4xl` (96px), mobile `3xl` (64px).
- Gunakan skala spacing dari front matter. Jangan menambah nilai acak seperti 37px atau 13px.
- Grid: layar desktop 4 kolom untuk benefit dan 3–4 kolom untuk kartu layanan. Tablet 2 kolom. Mobile 1 kolom, kecuali kartu kendaraan yang boleh 2 kolom di layar ≥ 360px dan teks harga tetap terbaca.
- Tidak ada scroll horizontal, baik RTL maupun LTR. Uji kedua arah.

## 5. Header

- Sticky, latar `background`, border bawah `border` tipis atau shadow ringan saat di-scroll.
- Desktop: logo di sisi awal (kanan untuk RTL, kiri untuk LTR), menu di tengah, lalu switcher bahasa dan tombol WhatsApp kecil.
- Menu: Home, Car Rental, Activities, About Us, Contact Us (terjemahan Arab wajib tersedia).
- Mobile: logo kompak, tombol menu dengan `aria-label`, WhatsApp tetap terlihat tanpa membuka menu.
- Logo tidak pernah dibalik di RTL dan tidak diubah proporsinya.

## 6. Hero

- Foto Bali lebar dan beresolusi tinggi. Subjek utama diposisikan agar tidak tertutup teks.
- Headline, subheadline, dan dua CTA. Teks diletakkan di area yang relatif tenang pada foto.
- Overlay gelap hanya jika kontras belum memenuhi aturan. Pilih overlay gradien lembut dari `navy` dengan opasitas rendah, bukan hitam pekat.
- Mobile: crop foto disesuaikan untuk layar sempit, teks tetap di atas area tenang.
- CTA utama: "Explore Services" / "استكشف الخدمات" (tombol `button-primary`). CTA kedua: "Chat on WhatsApp" / "تواصل عبر واتساب" (outline, bukan tombol hijau penuh agar tidak bersaing).
- Tidak ada form pencarian penerbangan, hotel, tanggal, atau jumlah penumpang.

## 7. Panel Shortcut Layanan

- Panel `floating-panel` yang menumpang sedikit di bawah hero (margin negatif 40–56px desktop).
- Isi: Car Rental, Rafting & Flying Fox, ATV Adventure, Water Sports. Setiap item punya ikon sederhana (satu warna, garis tipis) dan label.
- Setiap item adalah link ke section atau halaman layanan, dengan area sentuh minimal 44×44px.
- Desktop: horizontal dengan pemisah vertikal tipis. Mobile: grid 2 kolom, atau scroll horizontal dengan indikator yang jelas dan dapat dinavigasi keyboard.
- Tidak ada tanggal, dropdown, atau "availability".

## 8. Benefit Row

- Maksimal empat item, masing-masing ikon kecil (latar lingkaran `surface-soft`), judul singkat, dan satu kalimat.
- Hanya klaim yang sudah dikonfirmasi bisnis. Contoh yang boleh: pilihan kendaraan untuk berbagai jumlah penumpang; harga kendaraan sudah termasuk supir dan BBM; pemesanan langsung lewat WhatsApp.
- Dilarang: "best price guarantee", "24/7 support", "secure booking", penghargaan, lisensi, atau jumlah pelanggan kecuali sudah diverifikasi.

## 9. Kartu Layanan dan Aktivitas

- Anatomi kartu: gambar rasio 4:3 atau 16:10 → judul (`h3`) → deskripsi maksimal dua baris → harga "mulai dari" hanya jika sudah disetujui → CTA.
- Gambar selalu punya `alt` deskriptif dalam bahasa aktif.
- Overlay teks di atas gambar hanya di area bawah dengan gradien navy, dan teks putih di atasnya harus lolos kontras.
- Badge seperti "Bestseller", "Popular", "Trending" dilarang kecuali ada data yang mendukung.
- Harga mengikuti sumber. Untuk ATV Tandem, tulis persis "minimum 2–6 orang" sampai aturan dikonfirmasi; jangan ditafsirkan sendiri.
- Diskon tidak menjadi elemen utama sampai syarat dan ketentuannya dikonfirmasi.

## 10. Kartu Kendaraan

Setiap kartu kendaraan menampilkan: foto, nama kendaraan, kapasitas penumpang (dengan ikon), harga dalam SAR, dan CTA WhatsApp. Dua info di bawah ini wajib tampil di section kendaraan:
- Durasi sewa umum: 8–10 jam.
- Harga sudah termasuk BBM, supir, dan kendaraan.
- Overtime: 10% dari harga kendaraan per jam tambahan.

Dilarang menampilkan date picker, kalender, status ketersediaan, keranjang, checkout, atau form pemesanan.

## 11. Blok Promosi Editorial

- Layout dua kolom di desktop: foto Bali besar di satu sisi, teks dan CTA di sisi lain. Di mobile, foto di atas, teks di bawah.
- Judul contoh: "Your Bali Adventure Awaits" / "شارك في مغامرتك في بالي" (sesuaikan dengan copy final).
- Foto harus foto nyata Bali dan punya hak pakai. Foto pelanggan hanya dengan izin tertulis.

## 12. Tombol WhatsApp dan Pesan Terprefill

Aturan interaksi:
1. Klik CTA WhatsApp membuka `https://wa.me/62XXXXXXXXXX?text=...` dengan nomor tanpa `0` di depan dan tanpa tanda `+`.
2. Pesan terprefill dalam bahasa aktif, menyebut nama layanan/paket dan harga SAR.
3. Pengguna selalu meninjau dan mengirim sendiri. Tidak ada pengiriman otomatis.
4. Nomor disimpan di satu file konfigurasi (misalnya `config.ts`), bukan ditulis di banyak komponen.

Pesan Arab default:
`السلام عليكم، أود الاستفسار عن [اسم الخدمة] بسعر [السعر] ريال سعودي. هل يمكن تزويدي بالتفاصيل؟`

Pesan Inggris:
`Hello, I would like to enquire about [service name] at [price] SAR. Could you share the details?`

Floating WhatsApp button:
- Pojok bawah. Di RTL pindah ke pojok kiri.
- Tidak menutupi tombol penting, footer, atau kontrol mobile. Beri `padding-bottom` tambahan di body agar konten terakhir tidak tertutup.
- Hanya ikon dan label singkat; tampilkan label di desktop saja.

## 13. Bahasa dan Arah

- Saat bahasa berubah, seluruh teks, arah (`dir`), `lang` pada `<html>`, dan tata letak ikut berubah. Switcher bukan hanya mengganti label.
- RTL: teks rata kanan, panah dan ikon arah dibalik, logo, foto, dan ikon non-arah tidak dibalik.
- Judul dan deskripsi SEO (`<title>`, `meta description`) tersedia dalam dua bahasa dengan `hreflang`.

## 14. Footer

- Latar `navy`, teks putih. Berisi logo, menu, WhatsApp dan nomor telepon, dan teks hak cipta.
- Tidak ada form newsletter kecuali bisnis benar-benar mengelola langganan.
- Tidak ada link media sosial atau alamat yang belum diverifikasi. Peta hanya jika lokasi bisnis sudah pasti.

## 15. Gerak dan Interaksi

- Hover dan focus state wajib. Transisi 150–200ms pada warna dan shadow.
- Animasi masuk halus hanya untuk section utama, dan dinonaktifkan jika pengguna memilih `prefers-reduced-motion`.
- Tidak ada parallax, scroll-jacking, atau animasi dekoratif berulang.
- Focus ring: outline 2px `focus-ring` dengan offset 2px. Jangan hilangkan outline.

## 16. Aksesibilitas

- Urutan heading semantik: satu `h1` di hero, lalu `h2` per section, `h3` untuk kartu.
- Semua tombol ikon punya `aria-label` dalam bahasa aktif.
- Navigasi keyboard penuh, termasuk menu mobile dan panel shortcut.
- Gambar dekoratif `alt=""`. Gambar informatif punya alt deskriptif.

## 17. Performa dan SEO

- Gambar dalam format WebP atau AVIF, ukuran responsif (`srcset`), dan `loading="lazy"` kecuali hero.
- Hero dimuat dengan prioritas tinggi (`fetchpriority="high"`).
- Font dimuat dengan `font-display: swap` dan hanya subset yang dipakai.
- Gunakan `schema.org` `TravelAgency` atau `LocalBusiness` setelah data bisnis terverifikasi.

## 18. Cakupan

Termasuk: Home, Car Rental, Activities, About Us, Contact Us, Arab dan Inggris, responsif, link WhatsApp terprefill, SEO dasar.

Tidak termasuk kecuali disetujui terpisah: pembayaran online, checkout, reservasi otomatis, akun pelanggan, dashboard admin, backend/database, ketersediaan kendaraan real-time, booking penerbangan atau hotel, langganan newsletter.

## 19. Checklist Sebelum Launch

- [ ] Logo SYABAB resolusi tinggi sudah disetujui
- [ ] Nomor WhatsApp aktif dan sudah diuji
- [ ] Semua foto Bali punya hak pakai dan sesuai layanan
- [ ] Copy Arab dan Inggris final
- [ ] Harga semua kendaraan dan aktivitas sudah dicek ulang
- [ ] Aturan ATV Tandem (2–6 orang) sudah dikonfirmasi
- [ ] Syarat diskon sudah dikonfirmasi, atau diskon dihapus dari halaman
- [ ] Alamat/peta sudah diverifikasi, atau bagian peta dihapus
- [ ] Kontras warna lolos 4.5:1 untuk teks normal
- [ ] Tidak ada horizontal scroll di RTL maupun LTR, mobile maupun desktop
- [ ] Switcher bahasa mengubah konten dan arah
- [ ] Tidak ada klaim yang belum terverifikasi

## 20. Arah Akhir

Ikuti struktur landing page yang cerah: header bersih, hero Bali besar, panel layanan yang menumpang, benefit ringkas, kartu bergambar, blok promosi editorial, dan footer yang kuat. Gunakan navy dan emas dari logo, biru sebagai aksen aksi, dan WhatsApp sebagai jalur utama. Referensi visual hanya inspirasi tata letak; layanan, harga, foto, dan syarat yang sudah dikonfirmasi SYABAB adalah sumber kebenaran.
