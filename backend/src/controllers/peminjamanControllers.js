const Peminjaman = require("../models/peminjaman");
const koneksi = require("../models/db");

// --- UNTUK ROLE ADMIN ---
// Menampilkan semua riwayat untuk dipantau Admin
const index = (req, res) => {
    // Gunakan JOIN jika judul_buku di tabel peminjaman sebenarnya adalah ID Buku
    const query = `
        SELECT p.id, p.nama_peminjam, p.judul_buku, p.status, p.tanggal_pinjam 
        FROM peminjaman p
        ORDER BY p.id DESC
    `;

    koneksi.query(query, (err, result) => {
        if (err) return res.status(500).json({ error: "Gagal mengambil data riwayat: " + err.message });
        res.status(200).json(result);
    });
};

// --- UNTUK ROLE PETUGAS ---
// Ambil data yang statusnya 'Menunggu' saja
const getPersetujuan = (req, res) => {
    // Petugas hanya melihat yang 'Menunggu'
    const query = "SELECT p.*, b.judul FROM peminjaman p JOIN buku b ON p.judul_buku = b.id WHERE p.status = 'Menunggu'";
    koneksi.query(query, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
};
// --- UNTUK ROLE PEMINJAM / ADMIN ---
// Mengajukan pinjaman baru
const storePeminjaman = (req, res) => {
    const { nama_peminjam, judul_buku, tanggal_pinjam } = req.body;
    
    // Validasi input sederhana
    if (!nama_peminjam || !judul_buku) {
        return res.status(400).json({ error: "Nama dan Buku harus diisi!" });
    }

    const query = "INSERT INTO peminjaman (nama_peminjam, judul_buku, tanggal_pinjam, status) VALUES (?, ?, ?, 'Menunggu')";
    
    koneksi.query(query, [nama_peminjam, judul_buku, tanggal_pinjam || new Date()], (err, result) => {
        if (err) return res.status(500).json({ error: "Gagal menyimpan pengajuan: " + err.message });
        res.status(201).json({ message: "Pengajuan berhasil dikirim", id: result.insertId });
    });
};

// --- LOGIKA PERSETUJUAN (Petugas) ---
const updateStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body; 

    const queryUpdate = "UPDATE peminjaman SET status = ? WHERE id = ?";
    koneksi.query(queryUpdate, [status, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        // Jika disetujui, kurangi stok buku secara otomatis
        if (status === 'Dipinjam') {
            const queryStok = "UPDATE buku SET stok = stok - 1 WHERE id = (SELECT judul_buku FROM peminjaman WHERE id = ?)";
            koneksi.query(queryStok, [id]);
        }
        res.json({ message: "Berhasil diperbarui" });
    });
};
// --- LOGIKA HAPUS (Admin) ---
const destroyPeminjaman = (req, res) => {
    const { id } = req.params;
    const query = "DELETE FROM peminjaman WHERE id = ?";
    
    koneksi.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Gagal menghapus data: " + err.message });
        res.status(200).json({ message: "Data berhasil dihapus" });
    });
};

module.exports = { index, getPersetujuan, storePeminjaman, updateStatus, destroyPeminjaman };