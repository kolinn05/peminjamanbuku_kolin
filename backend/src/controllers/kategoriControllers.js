const koneksi = require("../models/db");

// Tampil semua kategori
const index = (req, res) => {
    koneksi.query("SELECT * FROM kategori", (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
};

// Tambah kategori
const storeKategori = (req, res) => {
    const { nama_kategori } = req.body;
    if (!nama_kategori) return res.status(400).json({ error: "Nama wajib diisi" });

    koneksi.query("INSERT INTO kategori (nama_kategori) VALUES (?)", [nama_kategori], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Berhasil tambah" });
    });
};

// Update kategori
const updateKategori = (req, res) => {
    const { id } = req.params;
    const { nama_kategori } = req.body;
    
    koneksi.query("UPDATE kategori SET nama_kategori = ? WHERE id = ?", [nama_kategori, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Berhasil update" });
    });
};

// Hapus kategori
const destroyKategori = (req, res) => {
    const { id } = req.params;
    koneksi.query("DELETE FROM kategori WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Berhasil hapus" });
    });
};

// EKSPOR HARUS SESUAI DENGAN ROUTES
module.exports = { index, storeKategori, updateKategori, destroyKategori };