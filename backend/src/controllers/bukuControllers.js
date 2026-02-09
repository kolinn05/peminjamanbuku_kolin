const Buku = require("../models/buku");
const koneksi = require("../models/db");

const createLog = (id_user, aksi) => {
    const q = "INSERT INTO log_aktivitas (id_user, aksi, tanggal) VALUES (?, ?, NOW())";
    koneksi.query(q, [id_user, aksi], (err) => {
        if (err) {
            console.error("Gagal membuat log:", err.message);
        } else {
            console.log("Log aktivitas berhasil dicatat.");
        }
    });
};

const index = (req, res) => {
    Buku.selectBuku((err, result) => {
        if (err) {
            console.error("Kesalahan SQL:", err.message); 
            return res.status(500).json({ error: "Gagal mengambil data dari database" });
        }
        res.status(200).json(result || []);
    });
};

const storeBuku = (req, res) => {
    // Ambil data dari body. PASTIKAN frontend mengirim 'adminId'
    const { judul, penulis, stok, id_kategori, adminId } = req.body;
    
    Buku.insertBuku(judul, penulis, stok, id_kategori, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        // LOGIKA PENTING: Jika adminId tidak ada, kita beri default (misal ID 1) 
        // agar log tetap tercatat untuk testing
        const pelakuId = adminId || 1; 
        
        createLog(pelakuId, `Menambah buku baru: ${judul}`);

        res.status(201).json({ message: "Buku berhasil disimpan" });
    });
};

const updateBuku = (req, res) => {
    const { id } = req.params;
    const { judul, penulis, stok, id_kategori, adminId } = req.body;
    
    Buku.updateBuku(id, judul, penulis, stok, id_kategori, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (adminId) {
            createLog(adminId, `Mengubah data buku ID: ${id} (${judul})`);
        }
        
        res.status(200).json({ message: "Buku berhasil diperbarui" });
    });
};

/**
 * MENGHAPUS BUKU
 */
const destroyBuku = (req, res) => {
    const { id } = req.params;
    const { adminId } = req.body; 

    Buku.deleteBuku(id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (adminId) {
            createLog(adminId, `Menghapus buku ID: ${id}`);
        }

        res.status(200).json({ message: "Buku berhasil dihapus" });
    });
};

module.exports = { 
    index, 
    storeBuku, 
    updateBuku,
    destroyBuku 
};