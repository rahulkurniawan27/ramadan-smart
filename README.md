# RAMADAN SMART

Aplikasi pendamping ibadah Ramadan berbasis Vue 3 + Vite + Tailwind CSS dan PWA.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

## Build produksi

```bash
npm run build
npm run preview
```

## Catatan fitur dan data

- Jurnal, checklist, target tadarus, dan pilihan kota disimpan pada `localStorage` browser/perangkat yang digunakan.
- Jadwal salat diminta berdasarkan ID kota dan tanggal lokal perangkat. Koneksi internet diperlukan untuk mengambil jadwal terbaru; nilai jadwal contoh hanya menjadi fallback saat API tidak tersedia.
- Data Al-Qur'an dan jadwal menggunakan API EQuran.id / MyQuran. Doa memiliki daftar fallback saat API tidak tersedia.
- Tanggal 1 Ramadan pada countdown merupakan estimasi kalender dan dapat berubah mengikuti penetapan resmi pemerintah.
- PWA memakai pembaruan otomatis dan cache runtime untuk membantu akses saat koneksi tidak stabil. Data lokal tidak otomatis tersinkron ke perangkat lain.

## Pengujian yang disarankan

1. Uji `npm run build` dan `npm run preview`.
2. Uji navigasi semua menu pada layar ponsel dan desktop.
3. Isi jurnal, muat ulang halaman, lalu pastikan checklist dan catatan tetap tersimpan.
4. Ganti kota dan verifikasi tanggal serta jadwal salat.
5. Buka Al-Qur'an, detail surat, audio murottal, pencarian doa, dan tab kajian.
6. Uji instalasi PWA dan mode offline setelah halaman pernah dibuka online.


## Revisi audio global, masjid, dan riwayat otomatis

- `src/components/AudioDock.vue` dipasang di `App.vue`, di luar `router-view`, sehingga elemen audio tidak dibuat ulang saat berpindah halaman. Sumber audio dikirim melalui event `ramadan:play-audio`.
- Radio Kultum dan murottal Al-Qur'an memakai pemutar global yang melayang di atas navigasi bawah.
- Pencarian masjid menggunakan geolocation browser dan Overpass API (OpenStreetMap) dalam radius 5 km. Peta memakai embed OpenStreetMap; foto dicoba dari tag OSM/Wikimedia Commons bila tersedia. Data foto tidak selalu tersedia untuk semua masjid.
- Riwayat bacaan Al-Qur'an tercatat otomatis setelah pengguna berada pada halaman surat minimal 30 detik dan menggulir sampai mendekati akhir surat. Ini merupakan indikator aktivitas baca, bukan verifikasi bahwa setiap ayat benar-benar dibaca.
- Akses lokasi membutuhkan izin pengguna dan HTTPS (localhost juga didukung). Pencarian masjid membutuhkan koneksi internet.
