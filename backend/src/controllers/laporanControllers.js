const Laporan = require("../models/laporan");

const index = (req, res) => {
    const { dari, sampai } = req.query;
    
    Laporan.selectLaporan(dari, sampai, (err, result) => {
        if (err) {
            return res.status(500).json({ 
                message: "Gagal mengambil data laporan", 
                error: err.message 
            });
        }
        res.status(200).json(result);
    });
};

module.exports = { index };