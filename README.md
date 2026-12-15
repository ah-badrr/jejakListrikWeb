# JejakListrik

Website JejakListrik memperkenalkan aplikasi Android untuk membantu penghuni rumah dan kos memantau perkiraan konsumsi listrik, biaya, dan emisi karbon. Website ini juga menyediakan simulasi penghematan dan tautan unduhan APK.

**Repository:** [ah-badrr/jejakListrikWeb](https://github.com/ah-badrr/jejakListrikWeb)

## Fitur

- Ringkasan tentang aplikasi dan fitur utamanya.
- Simulasi penghematan listrik berdasarkan pengurangan jam penggunaan kipas.
- Unduh APK dan panduan pemasangan Android.
- Pilihan mode terang dan gelap yang tersimpan di browser.
- Tata letak responsif untuk desktop dan perangkat seluler.

## Menjalankan secara lokal

Website ini menggunakan HTML, CSS, dan JavaScript tanpa proses build atau dependensi tambahan. Jalankan server web lokal dari direktori proyek, misalnya:

```bash
python3 -m http.server 8000
```

Kemudian buka <http://localhost:8000>.

## Menyediakan APK

Tombol unduh mengarah ke `downloads/JejakListrik-v1.0.apk`. Letakkan file APK dengan nama tersebut di direktori `downloads/` sebelum menerbitkan website agar unduhannya tersedia.

## Deployment

Website dapat diterbitkan sebagai situs statis, misalnya menggunakan GitHub Pages. Pilih branch dan direktori yang berisi `index.html` sebagai sumber publikasi. Pastikan APK sudah tersedia pada lokasi yang disebutkan di atas.
