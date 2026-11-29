# TokoKu - Katalog Produk

Aplikasi web sederhana untuk mengelola katalog produk, dibuat dengan **React** dan **Vite**.
Dikerjakan sebagai Tugas 7 mata kuliah Pengembangan Aplikasi Web.

- **Nama:** Nama Kamu
- **NIM:** 123456789
- **Demo:** https://react.domainkamu.fun
- **Repository:** https://github.com/USERNAME/tugas7-react

## Tampilan

![Tampilan desktop](screenshots/desktop.png)
![Tampilan mobile](screenshots/mobile.png)

## Fitur

- Menambah produk baru melalui form (dengan validasi sederhana)
- Menghapus produk
- Mencari produk berdasarkan nama
- Memfilter produk berdasarkan kategori
- Menandai produk sebagai favorit
- Melihat atau menyembunyikan detail produk
- Ringkasan otomatis: total produk, jumlah favorit, dan harga rata-rata
- Data tersimpan di `localStorage`, sehingga tidak hilang saat halaman di-refresh
- Tampilan responsif untuk desktop dan mobile

## Teknologi

- React
- Vite
- CSS biasa
- Font SN Pro (Google Fonts)

## Struktur Folder

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── StatCard.jsx
│   ├── SearchFilter.jsx
│   ├── ProductForm.jsx
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   └── Footer.jsx
├── data/
│   └── products.js
├── App.jsx
├── main.jsx
└── index.css
```

## Penjelasan Singkat

### Komponen

| Komponen | Fungsi |
|---|---|
| `Navbar` | Navigasi ke bagian Beranda, Katalog, dan Tentang |
| `Hero` | Sapaan, judul, serta nama dan NIM |
| `StatCard` | Kartu ringkasan angka (dipakai tiga kali) |
| `SearchFilter` | Kolom pencarian dan tombol filter kategori |
| `ProductForm` | Form tambah produk |
| `ProductCard` | Kartu satu produk (dipakai berulang) |
| `ProductList` | Menampilkan daftar produk dengan `map()` |
| `Footer` | Keterangan tugas dan identitas |

### Props

`App` mengirim data dan fungsi ke komponen anak lewat props. Contohnya `products`,
`onDelete`, dan `onToggleFavorite` dikirim ke `ProductList`, lalu diteruskan ke tiap
`ProductCard`. `StatCard` menerima `label`, `value`, dan `note`.

### State

- `App`: `products`, `keyword`, `activeCategory`, `showForm`
- `ProductForm`: `name`, `category`, `price`, `description`, `error`
- `ProductCard`: `showDetail`

### Event Handling

- `onSubmit` pada form tambah produk
- `onChange` pada kolom pencarian dan input form
- `onClick` pada tombol hapus, favorit, detail, filter kategori, dan tambah produk

### Conditional Rendering

- Form tambah produk hanya tampil saat tombol "Tambah produk" ditekan
- Pesan error tampil jika form belum lengkap
- Deskripsi produk tampil saat "Lihat detail" ditekan
- Pesan khusus tampil jika tidak ada produk yang cocok

### List Rendering

Daftar produk ditampilkan dengan `products.map(...)` dan setiap item memiliki `key`
berupa `id` produk.

## Cara Menjalankan

```bash
git clone https://github.com/USERNAME/tugas7-react.git
cd tugas7-react
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk membuat versi produksi:

```bash
npm run build
```

Hasilnya ada di folder `dist/`.