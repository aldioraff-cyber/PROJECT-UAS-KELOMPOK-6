# =====================================
# PROGRAM MANAJEMEN INVENTARIS BARANG
# Fitur: Create dan Validasi Input
# =====================================

# List untuk menyimpan data barang
inventaris = []


# Fungsi untuk menambahkan barang (CREATE)
def tambah_barang():
    print("\n=== TAMBAH BARANG ===")

    # Input kode barang
    kode = input("Masukkan kode barang: ").strip()

    if kode == "":
        print("Kode barang tidak boleh kosong!")
        return

    # Validasi kode barang duplikat
    for barang in inventaris:
        if barang["kode"] == kode:
            print("Kode barang sudah digunakan!")
            return

    # Input nama barang
    nama = input("Masukkan nama barang: ").strip()

    if nama == "":
        print("Nama barang tidak boleh kosong!")
        return

    # Input kategori barang
    kategori = input("Masukkan kategori barang: ").strip()

    if kategori == "":
        print("Kategori barang tidak boleh kosong!")
        return

    # Validasi stok dan harga
    try:
        stok = int(input("Masukkan jumlah stok: "))

        if stok < 0:
            print("Stok tidak boleh negatif!")
            return

        harga = float(input("Masukkan harga barang: "))

        if harga < 0:
            print("Harga tidak boleh negatif!")
            return

    except ValueError:
        print("Stok dan harga harus berupa angka!")
        return

    # Membuat data barang baru
    barang_baru = {
        "kode": kode,
        "nama": nama,
        "kategori": kategori,
        "stok": stok,
        "harga": harga
    }

    # Menyimpan barang ke dalam list
    inventaris.append(barang_baru)

    print("\nBarang berhasil ditambahkan!")


# Fungsi untuk menampilkan barang
def tampilkan_barang():
    print("\n=== DATA INVENTARIS BARANG ===")

    if len(inventaris) == 0:
        print("Belum ada data barang.")
        return

    for barang in inventaris:
        print("----------------------------")
        print("Kode     :", barang["kode"])
        print("Nama     :", barang["nama"])
        print("Kategori :", barang["kategori"])
        print("Stok     :", barang["stok"])
        print("Harga    : Rp", barang["harga"])


# Fungsi menu utama
def menu_utama():
    while True:
        print("\n================================")
        print("   MANAJEMEN INVENTARIS BARANG")
        print("================================")
        print("1. Tambah Barang")
        print("2. Tampilkan Barang")
        print("3. Keluar")

        pilihan = input("Pilih menu (1-3): ")

        if pilihan == "1":
            tambah_barang()

        elif pilihan == "2":
            tampilkan_barang()

        elif pilihan == "3":
            print("Terima kasih. Program selesai.")
            break

        else:
            print("Pilihan tidak valid! Silakan coba lagi.")


# Menjalankan program
if __name__ == "__main__":
    menu_utama()