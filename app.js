function validasi() {
    let nama = document.getElementById("nama").value;
    let deskripsi = document.getElementById("deskripsi").value;
    let jumlah = document.getElementById("jumlah").value;
    let kategori = document.getElementById("kategori").value;
    let tanggal = document.getElementById("tanggal").value;

    if (nama === "" || deskripsi === "" || jumlah === "" || kategori === "" || tanggal === "") {
        alert("Data belum lengkap!");
        return false;
    }

    alert("Transaksi berhasil disimpan");
    return true;
}
function tambahTransaksi() {
    let nama = document.getElementById("nama").value;
    let buku = document.getElementById("buku").value;
    let jumlah = document.getElementById("jumlah").value;
    let kategori = document.getElementById("kategori").value;
    let tanggal = document.getElementById("tanggal").value;

    // Validasi sederhana
    if (nama === "" || buku === "" || jumlah === "" || kategori === "" || tanggal === "") {
        alert("Semua data wajib diisi!");
        return;
    }

    // Ambil tabel
    let tabel = document.getElementById("tabelTransaksi");

    // Buat baris baru
    let row = tabel.insertRow();

    row.insertCell(0).innerHTML = nama;
    row.insertCell(1).innerHTML = buku;
    row.insertCell(2).innerHTML = jumlah;
    row.insertCell(3).innerHTML = kategori;
    row.insertCell(4).innerHTML = tanggal;

    // Reset form
    document.getElementById("nama").value = "";
    document.getElementById("buku").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("tanggal").value = "";

    alert("Transaksi berhasil ditambahkan!");
}
// Array untuk menyimpan data transaksi
let transaksi = [];

// Function menampilkan data ke tabel
function tampilTransaksi() {
    let tbody = document.getElementById("dataTransaksi");
    tbody.innerHTML = "";

    transaksi.forEach((data, index) => {
        let row = `
            <tr>
                <td>${index + 1}</td>
                <td>${data.nama}</td>
                <td>${data.judul}</td>
                <td>${data.kategori}</td>
                <td>${data.jumlah}</td>
                <td>${data.tanggal}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Function tambah transaksi
function tambahTransaksi() {
    let nama = document.getElementById("nama").value;
    let judul = document.getElementById("judul").value;
    let kategori = document.getElementById("kategori").value;
    let jumlah = document.getElementById("jumlah").value;
    let tanggal = document.getElementById("tanggal").value;

    // Validasi
    if (nama === "" || judul === "" || kategori === "" || jumlah === "" || tanggal === "") {
        alert("Semua data wajib diisi!");
        return;
    }

    // Simpan ke array
    transaksi.push({
        nama: nama,
        judul: judul,
        kategori: kategori,
        jumlah: jumlah,
        tanggal: tanggal
    });

    // Tampilkan ulang tabel
    tampilTransaksi();

    // Reset form
    document.getElementById("nama").value = "";
    document.getElementById("judul").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("tanggal").value = "";
}
