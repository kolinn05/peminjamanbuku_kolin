const koneksi = require("./db");

// UNTUK ADMIN: Menampilkan semua
const selectAllPeminjaman = (callback) => {
    const q = `SELECT peminjaman.*, buku.judul AS nama_buku 
               FROM peminjaman 
               LEFT JOIN buku ON peminjaman.judul_buku = buku.id 
               ORDER BY peminjaman.id DESC`;
    koneksi.query(q, callback);
};

// UNTUK PETUGAS: Ambil yang 'Menunggu' ATAU NULL/Kosong
const selectPendingPeminjaman = (callback) => {
    const q = `SELECT peminjaman.*, buku.judul AS nama_buku 
               FROM peminjaman 
               LEFT JOIN buku ON peminjaman.judul_buku = buku.id 
               WHERE peminjaman.status = 'Menunggu' 
               OR peminjaman.status IS NULL 
               OR peminjaman.status = ''
               ORDER BY peminjaman.id DESC`;
    koneksi.query(q, callback);
};

// Insert: Pastikan masuk sebagai 'Menunggu'
const insertPeminjaman = (nama, judul_buku, tanggal, callback) => {
    const q = "INSERT INTO peminjaman (nama_peminjam, judul_buku, tanggal_pinjam, status) VALUES (?, ?, ?, 'Menunggu')";
    koneksi.query(q, [nama, judul_buku, tanggal], callback);
};

// TAMBAHKAN INI: Fungsi Delete
const deletePeminjaman = (id, callback) => {
    const q = "DELETE FROM peminjaman WHERE id = ?";
    koneksi.query(q, [id], callback);
};

// UPDATE BAGIAN INI: Masukkan deletePeminjaman ke dalam exports
module.exports = { 
    selectAllPeminjaman, 
    selectPendingPeminjaman, 
    insertPeminjaman, 
    deletePeminjaman 
};