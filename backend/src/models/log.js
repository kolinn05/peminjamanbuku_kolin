const koneksi = require("./db");

const Log = {
  // ambil data log
  getAll: (callback) => {
    const q = `
      SELECT 
        log_aktivitas.id,
        log_aktivitas.aksi,
        log_aktivitas.tanggal,
        users.username
      FROM log_aktivitas
      LEFT JOIN users ON log_aktivitas.id_user = users.id
      ORDER BY log_aktivitas.tanggal DESC
    `;
    koneksi.query(q, callback);
  },

  // simpan log
  create: (idUser, aksi, callback) => {
    const q = `
      INSERT INTO log_aktivitas (id_user, aksi, tanggal)
      VALUES (?, ?, NOW())
    `;
    koneksi.query(q, [idUser, aksi], callback);
  }
};

module.exports = Log;
