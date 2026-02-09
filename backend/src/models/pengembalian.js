const koneksi = require("./db");

const Pengembalian = {
    // Mengambil semua data dari database
    getAll: (callback) => {
        const q = `SELECT pengembalian.*, peminjaman.nama_peminjam, peminjaman.judul_buku 
                   FROM pengembalian 
                   JOIN peminjaman ON pengembalian.peminjaman_id = peminjaman.id`;
        return koneksi.query(q, callback);
    },

    // Menambah data baru
    create: (data, callback) => {
        const q = "INSERT INTO pengembalian (peminjaman_id, tanggal_kembali, denda, status_pengembalian) VALUES (?, ?, ?, ?)";
        return koneksi.query(q, [data.peminjaman_id, data.tanggal_kembali, data.denda, data.status_pengembalian], callback);
    },

    // Menghapus data
    delete: (id, callback) => {
        const q = "DELETE FROM pengembalian WHERE id = ?";
        return koneksi.query(q, [id], callback);
    }
};

module.exports = Pengembalian;