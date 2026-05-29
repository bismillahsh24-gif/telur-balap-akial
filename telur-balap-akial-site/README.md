# TELUR BALAP AKIAL — Landing Page

Landing page statis, responsif, cepat, dan SEO-friendly untuk usaha penjualan telur ayam ras TELUR BALAP AKIAL / Rumah Telur AKIAL.

## Struktur file

```text
index.html
assets/
  css/styles.css
  js/config.js
  js/main.js
  img/*.webp
  favicon.svg
robots.txt
sitemap.xml
```

## Cara menjalankan

Buka `index.html` langsung di browser, atau unggah seluruh folder ini ke hosting statis seperti cPanel, Netlify, Vercel, GitHub Pages, atau hosting lain.

## Mengubah harga, nomor WhatsApp, dan jam

Edit file:

```text
assets/js/config.js
```

Ubah nilai berikut:

```js
productPriceLabel: "Rp45.000",
phoneDisplay: "082345560549",
phoneInternational: "6282345560549",
hoursLabel: "07.00–20.00"
```

## SEO

Meta title dan meta description sudah dipasang di `index.html`.
Schema `LocalBusiness` juga sudah dipasang di bagian `<head>`.

Sebelum publish, ubah URL pada `sitemap.xml` ke domain asli website.

## Foto

Semua foto yang dipakai adalah foto asli yang disertakan dalam brief. Foto sudah dioptimalkan ke format WebP agar loading lebih cepat.
