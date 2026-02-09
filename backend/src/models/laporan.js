const koneksi = require("./db");

const selectLaporan = (dari, sampai, callback) => {
    let q = `SELECT peminjaman.*, users.username, buku.judul 
             FROM peminjaman 
             JOIN users ON peminjaman.id_user = users.id_user 
             JOIN buku ON peminjaman.id_buku = buku.id_buku`;
    
    if (dari && sampai) {
        q += ` WHERE peminjaman.tanggal_pinjam BETWEEN ? AND ?`;
        koneksi.query(q, [dari, sampai], callback);
    } else {
        q += ` ORDER BY peminjaman.tanggal_pinjam DESC`;
        koneksi.query(q, callback);
    }
};

module.exports = { selectLaporan };