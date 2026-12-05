# Koperasi Sekolah - Prototipe Front-End Pemesanan

Tugas Mandiri Mata Kuliah **E-Business System**
Program Studi Pendidikan Teknologi Informasi dan Komunikasi

| | |
|---|---|
| Nama / NIM | Yemima Milka Dalita / 24208079 |
| Sekolah PPL | SMKS Kristen 1 Tomohon |
| Demo online | https://24208079.github.io/Tgs-Mandiri-E-Business_24208079/ |
| Video demonstrasi | [isi tautan video] |

## Deskripsi
Prototipe front-end untuk memesan barang di koperasi sekolah. Siswa melihat katalog, memilih produk, memasukkannya ke keranjang, lalu mengirim pesanan untuk diambil saat istirahat atau pulang sekolah. Seluruh data produk, harga, dan pengguna adalah **simulasi**. Tidak ada data pribadi yang dikumpulkan dan tidak ada back-end.

## Halaman
| Berkas | Fungsi |
|---|---|
| `index.html` | Katalog produk, pencarian, dan filter kategori |
| `produk.html` | Detail produk dan pemilihan jumlah |
| `pesan.html` | Keranjang, formulir pemesanan, validasi, dan pesan sukses |

## Fitur JavaScript
- Pencarian dan filter kategori secara langsung
- Penghitung jumlah dengan batas stok
- Keranjang berbasis `localStorage` dengan total otomatis
- Validasi formulir (nama, kelas, waktu ambil) dan pesan kesalahan/keberhasilan
- Tampilan responsif (desktop dan mobile)

## Struktur folder
```
index.html
produk.html
pesan.html
css/style.css
js/data.js     (data produk simulasi)
js/app.js      (fungsi keranjang dan notifikasi)
```

## Cara menjalankan
Unduh atau clone repositori, lalu buka `index.html` di peramban. Tidak perlu instalasi.

## Teknologi
HTML, CSS, dan JavaScript murni tanpa pustaka tambahan.

## Pernyataan
Dikerjakan secara individu. Rancangan awal kode dan dokumentasi dibantu asisten AI (Claude, Anthropic); seluruh isinya telah saya pelajari, uji, dan sesuaikan. Ikon produk berupa emoji standar Unicode.
