
import * as readline from "readline";

// Struktur data barang
interface Barang {
    kode: string;
    nama: string;
    kategori: string;
    stok: number;
    harga: number;
}

// Tempat penyimpanan data sementara (Dataset awal)
const inventaris: Barang[] = [
    { kode: "B001", nama: "Pensil", kategori: "ATK", stok: 20, harga: 2000 },
    { kode: "B002", nama: "Buku", kategori: "ATK", stok: 3, harga: 5000 },
    { kode: "B003", nama: "Penghapus", kategori: "ATK", stok: 0, harga: 1500 }
];
// Membuat koneksi input dan output terminal
const rl = readline.createInterface({   
    input: process.stdin,
    output: process.stdout
});

// Fungsi untuk menerima input dari terminal
function tanya(pertanyaan: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(pertanyaan, (jawaban: string) => {
            resolve(jawaban.trim());
        });
    });
}
// Menentukan status stok barang
function statusStok(barang: Barang): string {
    if (barang.stok >= 0) {
        if (barang.stok > 0) {
            if (barang.stok <= 5) {
                return "Stok menipis";
            }
            return "Tersedia";
        }
        return "Stok habis";
    }
    return "Stok tidak valid";
}
// Fungsi menghitung total nilai seluruh stok
function hitungTotalNilaiStok(): number {
    let totalNilai = 0;

    for (let i = 0; i < inventaris.length; i++) {
        const barang = inventaris[i];
        totalNilai += barang.stok * barang.harga;
    }

    return totalNilai;
}
// Menghitung persentase barang yang memiliki stok
function hitungPersentaseStokTersedia(): number {
    let jumlahTersedia = inventaris.length;

    for (const barang of inventaris) {
        if (barang.stok === 0) {
            jumlahTersedia -= 1;
        }
    }

    if (inventaris.length === 0) {
        return 0;
    }

    let persentase = jumlahTersedia;
    persentase *= 100;
    persentase /= inventaris.length;

    return persentase;
}
// Fungsi CREATE: menambahkan barang
async function tambahBarang(): Promise<void> {
    console.log("\n=== TAMBAH DATA BARANG ===");

    const kode = await tanya("Masukkan kode barang: ");

    if (kode === "") {
        console.log("Error: Kode barang tidak boleh kosong.");
        return;
    }

    // Memeriksa kode barang yang sudah digunakan
    const kodeSudahAda = inventaris.some(
        (barang) => barang.kode.toLowerCase() === kode.toLowerCase()
    );

    if (kodeSudahAda) {
        console.log("Error: Kode barang sudah digunakan.");
        return;
    }

    const nama = await tanya("Masukkan nama barang: ");

    if (nama === "") {
        console.log("Error: Nama barang tidak boleh kosong.");
        return;
    }

    const kategori = await tanya("Masukkan kategori barang: ");

    if (kategori === "") {
        console.log("Error: Kategori barang tidak boleh kosong.");
        return;
    }

    const inputStok = await tanya("Masukkan jumlah stok: ");
    const stok = Number(inputStok);

    if (
        inputStok === "" ||
        !Number.isInteger(stok) ||
        stok < 0
    ) {
        console.log("Error: Stok harus bilangan bulat dan tidak boleh negatif.");
        return;
    }

    const inputHarga = await tanya("Masukkan harga barang: ");
    const harga = Number(inputHarga);

    if (
        inputHarga === "" ||
        !Number.isFinite(harga) ||
        harga < 0
    ) {
        console.log("Error: Harga harus berupa angka dan tidak boleh negatif.");
        return;
    }

    // Membuat objek barang baru
    const barangBaru: Barang = {
        kode,
        nama,
        kategori,
        stok,
        harga
    };

    // Menyimpan barang ke dalam array
    inventaris.push(barangBaru);

    console.log("\nBarang berhasil ditambahkan!");
}

// Fungsi READ: menampilkan seluruh data barang
function tampilkanBarang(): void {
    console.log("\n=== DATA INVENTARIS BARANG ===");

    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    inventaris.forEach((barang, index) => {
        console.log(`\nBarang ke-${index + 1}`);
        console.log(`Kode     : ${barang.kode}`);
        console.log(`Nama     : ${barang.nama}`);
        console.log(`Kategori : ${barang.kategori}`);
        console.log(`Stok     : ${barang.stok}`);
        console.log(`Harga    : Rp${barang.harga.toLocaleString("id-ID")}`);
        console.log(`Status   : ${statusStok(barang)}`);

        const lusin = Math.floor(barang.stok / 12);
        const sisa = barang.stok % 12;

        console.log(`Jumlah   : ${lusin} lusin ${sisa} unit`);
        console.log("--------------------------------");
    });

    console.log(`Total nilai seluruh stok: Rp${hitungTotalNilaiStok().toLocaleString("id-ID")}`);
    console.log(`Persentase stok tersedia: ${hitungPersentaseStokTersedia().toFixed(1)}%`);
}
// Fungsi READ: menampilkan detail barang berdasarkan kode
async function detailBarang(): Promise<void> {
    console.log("\n=== DETAIL BARANG ===");

    // Memeriksa apakah data barang kosong
    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    // Meminta kode barang dari pengguna
    const kode = await tanya("Masukkan kode barang: ");

    if (kode === "") {
        console.log("Error: Kode barang tidak boleh kosong.");
        return;
    }

    // Mencari barang menggunakan find
    const barang = inventaris.find(
        (item) => item.kode.toLowerCase() === kode.toLowerCase()
    );

    // Memeriksa apakah barang ditemukan
    if (barang === undefined) {
        console.log("Barang dengan kode tersebut tidak ditemukan.");
        return;
    }

    // Menampilkan detail barang
    console.log("\n=== DETAIL BARANG DITEMUKAN ===");
    console.log(`Kode     : ${barang.kode}`);
    console.log(`Nama     : ${barang.nama}`);
    console.log(`Kategori : ${barang.kategori}`);
    console.log(`Stok     : ${barang.stok}`);
    console.log(
        `Harga    : Rp${barang.harga.toLocaleString("id-ID")}`
    );
}
// Fungsi UPDATE: mengubah data barang
async function ubahBarang(): Promise<void> {
    console.log("\n=== UPDATE DATA BARANG ===");

    const kode = await tanya("Masukkan kode barang yang ingin diubah: ");

    const barang = inventaris.find(
        (item) => item.kode.toLowerCase() === kode.toLowerCase()
    );

    if (!barang) {
        console.log("Error: Barang tidak ditemukan.");
        return;
    }

    console.log("\nMasukkan data baru.");
    console.log("Tekan Enter jika tidak ingin mengubah data.");

    const namaBaru = await tanya(`Nama baru (${barang.nama}): `);
    const kategoriBaru = await tanya(`Kategori baru (${barang.kategori}): `);
    const inputStok = await tanya(`Stok baru (${barang.stok}): `);
    const inputHarga = await tanya(`Harga baru (${barang.harga}): `);

    let stokBaru = barang.stok;
    let hargaBaru = barang.harga;

    if (inputStok !== "") {
        stokBaru = Number(inputStok);

        if (!Number.isInteger(stokBaru) || stokBaru < 0) {
            console.log("Error: Stok tidak valid.");
            return;
        }
    }

    if (inputHarga !== "") {
        hargaBaru = Number(inputHarga);

        if (!Number.isFinite(hargaBaru) || hargaBaru < 0) {
            console.log("Error: Harga tidak valid.");
            return;
        }
    }

       const perubahanStok = stokBaru - barang.stok;

    barang.nama = namaBaru || barang.nama;
    barang.kategori = kategoriBaru || barang.kategori;
    barang.stok = stokBaru;
    barang.harga = hargaBaru;

    console.log(`Perubahan stok: ${perubahanStok}`);
    console.log("\nData barang berhasil diperbarui!");
}
// Fungsi DELETE: menghapus data barang
async function hapusBarang(): Promise<void> {
    console.log("\n=== DELETE DATA BARANG ===");

    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    const kode = await tanya("Masukkan kode barang yang ingin dihapus: ");

    if (kode === "") {
        console.log("Error: Kode barang tidak boleh kosong.");
        return;
    }

    const index = inventaris.findIndex(
        (barang) => barang.kode.toLowerCase() === kode.toLowerCase()
    );

    if (index === -1) {
        console.log("Error: Barang tidak ditemukan.");
        return;
    }

    console.log("\nData barang yang akan dihapus:");
    console.log(`Kode : ${inventaris[index].kode}`);
    console.log(`Nama : ${inventaris[index].nama}`);

    const konfirmasi = await tanya(
        "Yakin ingin menghapus barang ini? (Y/N): "
    );

    if (konfirmasi.toLowerCase() !== "y") {
        console.log("Penghapusan dibatalkan.");
        return;
    }

    inventaris.splice(index, 1);

    console.log("\nData barang berhasil dihapus!");
}// Fungsi SEARCH: mencari barang berdasarkan kode, nama, dan kategori
async function cariBarang(): Promise<void> {
    console.log("\n=== CARI BARANG ===");

    // Memeriksa apakah data barang tersedia
    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    // Meminta kata kunci pencarian
    const kataKunci = (await tanya("Masukkan kode atau nama barang: ")).toLowerCase();

    if (kataKunci === "") {
        console.log("Kata kunci tidak boleh kosong.");
        return;
    }

    // Meminta kategori sebagai filter tambahan
    const filterKategori = (await tanya("Masukkan kategori (atau ketik semua): ")).toLowerCase();

    // Mencari barang berdasarkan kode, nama, dan kategori
    const hasilPencarian = inventaris.filter((barang) => {
        const cocokKataKunci =
            barang.kode.toLowerCase().includes(kataKunci) ||
            barang.nama.toLowerCase().includes(kataKunci);

        const cocokKategori =
            filterKategori === "semua" ||
            barang.kategori.toLowerCase().includes(filterKategori);

        return cocokKataKunci && cocokKategori;
    });

    // Menampilkan jumlah hasil pencarian
    console.log(`\nJumlah barang ditemukan: ${hasilPencarian.length}`);

    if (hasilPencarian.length === 0) {
        console.log("Barang tidak ditemukan.");
        return;
    }

    // Menampilkan hasil pencarian
    hasilPencarian.forEach((barang, index) => {
        console.log(`\nBarang ke-${index + 1}`);
        console.log(`Kode     : ${barang.kode}`);
        console.log(`Nama     : ${barang.nama}`);
        console.log(`Kategori : ${barang.kategori}`);
        console.log(`Stok     : ${barang.stok}`);
        console.log(`Harga    : Rp${barang.harga.toLocaleString("id-ID")}`);
        console.log("--------------------------------");
    });
}
// Fungsi menu utama
async function menuUtama(): Promise<void> {
    let berjalan = true;

    while (berjalan) {
        console.log("\n================================");
        console.log("   MANAJEMEN INVENTARIS BARANG");
        console.log("================================");
        console.log("1. Tambah Barang");
        console.log("2. Tampilkan Semua Barang");
        console.log("3. Detail Barang Berdasarkan Kode");
        console.log("4. Update Barang");
        console.log("5. Hapus Barang");
        console.log("6. Cari Barang");
        console.log("7. Keluar");

        const pilihan = await tanya("Pilih menu (1-7): ");

        switch (pilihan) {
            case "1":
                await tambahBarang();
                break;

            case "2":
                tampilkanBarang();
                break;

            case "3":
                await detailBarang();
                break;

            case "4":
                await ubahBarang();
                break;

            case "5":
                await hapusBarang();
                break;

           case "6":
    await cariBarang();
    break;

case "7":
    console.log("Program selesai. Terima kasih.");
    berjalan = false;
    break;
            default:
                console.log("Error: Pilihan menu tidak valid.");
        }
    }

    rl.close();
}

// Menjalankan program
menuUtama().catch((error: Error) => {
    console.error("Terjadi kesalahan:", error.message);
    rl.close();
});
