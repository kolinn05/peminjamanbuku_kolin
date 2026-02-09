const koneksi = require("./db");

const selectBuku = (callback) => {
    const q = `
        SELECT buku.*, kategori.nama_kategori 
        FROM buku 
        LEFT JOIN kategori ON buku.id_kategori = kategori.id`;
    koneksi.query(q, callback);
};

const insertBuku = (judul, penulis, stok, id_kategori, callback) => {
    const q = "INSERT INTO buku (judul, penulis, stok, id_kategori) VALUES (?, ?, ?, ?)";
    koneksi.query(q, [judul, penulis, stok, id_kategori], callback);
};

const selectBukuById = (id, callback) => {
    const q = "SELECT * FROM buku WHERE id = ?";
    koneksi.query(q, [id], callback);
};

const updateBuku = (id, judul, penulis, stok, id_kategori, callback) => {
    const q = "UPDATE buku SET judul=?, penulis=?, stok=?, id_kategori=? WHERE id=?";
    koneksi.query(q, [judul, penulis, stok, id_kategori, id], callback);
};
const deleteBuku = (id, callback) => {
    const q = "DELETE FROM buku WHERE id = ?";
    koneksi.query(q, [id], callback);
};

module.exports = { selectBuku,
                   insertBuku,
                   selectBukuById, 
                   updateBuku, 
                   deleteBuku };