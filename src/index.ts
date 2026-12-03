
import * as readline from "readline";

// Struktur data barang
interface Barang {
    kode: string;
    nama: string;
    kategori: string;
    stok: number;
    harga: number;
}

// Tempat penyimpanan data sementara
const inventaris: Barang[] = [];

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

    // Memeriksa apakah data barang kosong
    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    // Menampilkan seluruh data menggunakan forEach
    inventaris.forEach((barang, index) => {
        console.log(`\nBarang ke-${index + 1}`);
        console.log(`Kode     : ${barang.kode}`);
        console.log(`Nama     : ${barang.nama}`);
        console.log(`Kategori : ${barang.kategori}`);
        console.log(`Stok     : ${barang.stok}`);
        console.log(
            `Harga    : Rp${barang.harga.toLocaleString("id-ID")}`
        );
        console.log("--------------------------------");
    });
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
        console.log("4. Keluar");

        const pilihan = await tanya("Pilih menu (1-4): ");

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
                console.log("Program selesai. Terima kasih.");
                berjalan = false;
                break;

            default:
                console.log("Error: Pilihan menu tidak valid.");
        }
    }

    // Menutup koneksi terminal
    rl.close();
}

// Menjalankan program
menuUtama().catch((error: Error) => {
    console.error("Terjadi kesalahan:", error.message);
    rl.close();
});
