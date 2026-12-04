## Pembagian Tugas Kelompok

| No | Nama Anggota | NIM | Username GitHub | Tugas dan Tanggung Jawab | Repository |
|---|---|---|---|---|---|
| 1 | Aldio Raffi Firmanzah |263140707111055 | @aldioraff-cyber | Setup repository GitHub, menyusun proposal proyek, membuat analisis awal, menyusun README.md, dan daftar fitur aplikasi. | [PROJECT-UAS-KELOMPOK-6](https://github.com/aldioraff-cyber/PROJECT-UAS-KELOMPOK-6) |
| 2 | Muhammad Akmal Dwi Rahit Wahyu | 263140707111073 | @wahyusatriyo2111 | Membuat flowchart, merancang struktur data dan fungsi, menerapkan tipe data, variabel, ekspresi dan operator, seleksi kondisi, serta kerangka menu menggunakan perulangan. | [PROJECT-UAS-KELOMPOK-6](https://github.com/aldioraff-cyber/PROJECT-UAS-KELOMPOK-6) |
| 3 | Fatih Iyad Ibrahim | 263140707111068 | @fatihiyadibrahim87 | Membuat fitur CREATE untuk menambahkan data barang, membuat validasi input, serta menguji proses penambahan data barang. | [PROJECT-UAS-KELOMPOK-6](https://github.com/aldioraff-cyber/PROJECT-UAS-KELOMPOK-6) |

## Daftar Fitur Aplikasi

Aplikasi Manajemen Stok dan Inventaris Barang Toko merupakan aplikasi berbasis console yang dibuat menggunakan TypeScript. Aplikasi ini digunakan untuk membantu pengguna mengelola data barang toko melalui menu sederhana.

### Fitur Utama

1. **Menu Utama**  
   Menampilkan pilihan menu aplikasi dan terus berulang sampai pengguna memilih menu keluar.

2. **Create (Tambah Barang)**  
   Menambahkan data barang baru yang terdiri dari ID barang, nama barang, kategori, harga, dan jumlah stok.

3. **Read (Lihat Barang)**  
   Menampilkan seluruh data barang serta melihat detail barang berdasarkan ID.

4. **Update (Ubah Barang)**  
   Mengubah informasi barang berdasarkan ID, seperti nama barang, kategori, harga, dan jumlah stok.

5. **Delete (Hapus Barang)**  
   Menghapus data barang berdasarkan ID dengan konfirmasi sebelum penghapusan dilakukan.

6. **Search (Cari Barang)**  
   Mencari barang berdasarkan ID atau nama barang, serta menyediakan filter berdasarkan kategori. Pencarian tidak membedakan huruf besar dan kecil.

7. **Validasi Input**  
   Memeriksa data yang dimasukkan pengguna untuk menghindari kesalahan input, seperti ID duplikat, data kosong, serta harga dan stok yang tidak valid.

### Penyimpanan Data

Data barang disimpan sementara menggunakan struktur data di dalam program selama aplikasi berjalan. Data akan kembali kosong ketika program dihentikan.

### Batasan Aplikasi

- Tidak menggunakan sistem login atau pembagian hak akses pengguna.
- Tidak menyediakan pencatatan transaksi penjualan.
- Tidak menyediakan fitur stok masuk dan stok keluar secara terpisah.
- Tidak menggunakan database permanen.
