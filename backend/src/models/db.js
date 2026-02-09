const mysql = require("mysql2");
const koneksi = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "peminjaman",
});
koneksi.connect((err) => {
    if (err) {
        console.error("Error koneksi ke database", err.stack);
        return;
    }
    console.log("Berhasil koneksi ke database peminjaman");
});
module.exports = koneksi;