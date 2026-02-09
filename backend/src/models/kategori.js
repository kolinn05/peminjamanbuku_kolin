const koneksi = require("./db");

const Kategori = {
    getAll: (callback) => {
        koneksi.query("SELECT * FROM kategori", callback);
    },
    insert: (nama_kategori, callback) => {
        koneksi.query("INSERT INTO kategori (nama_kategori) VALUES (?)", [nama_kategori], callback);
    },
    update: (id, nama_kategori, callback) => {
        koneksi.query("UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?", [nama_kategori, id], callback);
    },
    delete: (id, callback) => {
        koneksi.query("DELETE FROM kategori WHERE id_kategori = ?", [id], callback);
    }
};

module.exports = Kategori;