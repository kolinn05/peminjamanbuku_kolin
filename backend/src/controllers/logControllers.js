const logModel = require("../models/log");

// Untuk dipanggil Route (Tampilan Frontend)
const getLogs = (req, res) => {
    logModel.getAll((err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
};

// Untuk dipanggil Controller lain (Perekam Otomatis)
const createLog = (idUser, aksi) => {
    logModel.create(idUser, aksi, (err) => {
        if (err) console.error("Gagal simpan log:", err.message);
    });
};

module.exports = { getLogs, createLog };