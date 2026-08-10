# Portfolio Tailwind — Starter Kit

Template portfolio responsive berbahasa Indonesia dengan Tailwind CSS utility classes, vanilla JavaScript, dark/light mode, filter portfolio, modal detail project, testimonial carousel, validasi form, loading screen, parallax ringan, reveal animation, dan SEO metadata dasar.

## Struktur

- `index.html` — halaman utama
- `assets/css/style.css` — komponen kecil/custom CSS yang melengkapi utility Tailwind
- `assets/js/main.js` — seluruh interaksi
- `assets/images/*.svg` — placeholder visual yang bisa diganti
- `assets/favicon.svg` — favicon
- `assets/cv-placeholder.txt` — ganti dengan CV PDF Anda
- `README.md` — panduan

## Menjalankan

Cara paling sederhana: buka `index.html` di browser.

Untuk development yang lebih nyaman, gunakan local server, misalnya:
- VS Code Live Server
- `python -m http.server 8000`

## Kustomisasi cepat

1. Ganti nama, title, bio, kontak, social links, dan statistik di `index.html`.
2. Ganti data project, services, dan testimonials di bagian array pada `assets/js/main.js`.
3. Ganti placeholder SVG di `assets/images/` dengan foto/project Anda sendiri.
4. Ganti `assets/cv-placeholder.txt` dengan file CV PDF dan ubah link download di HTML jika perlu.
5. Form saat ini hanya melakukan validasi frontend. Hubungkan ke backend, Formspree, Netlify Forms, atau API Anda agar submission benar-benar terkirim.
6. Tailwind dimuat via CDN untuk kemudahan. Untuk production, sebaiknya compile Tailwind menggunakan build pipeline agar CSS lebih kecil dan terkontrol.

## Catatan SEO & performa

- Sudah tersedia `description`, semantic sections, heading hierarchy, alt text, lazy-loading project images, dan `theme-color`.
- Untuk production, gunakan gambar WebP/AVIF yang terkompresi.
- Tambahkan Open Graph/Twitter metadata dan sitemap ketika domain sudah final.
- Jika menggunakan font eksternal, pertimbangkan self-hosting untuk kontrol performa.
