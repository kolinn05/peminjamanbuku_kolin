const koneksi = require("./db");

const getDashboardStats = (callback) => {
    const q = `
    SELECT
    (SELECT COUNT(*) FROM user) AS totalUser,
    (SELECT COUNT(*) FROM buku) AS totalBuku,
    (SELECT COUNT(*) FROM peminjaman WHERE status = 'dipinjam') AS peminjamanAktif
    `;
    koneksi.query(q, callback);
};

module.exports = { getDashboardStats };
