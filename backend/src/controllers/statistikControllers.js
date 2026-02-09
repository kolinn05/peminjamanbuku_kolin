const Statistik = require("../models/statistik");

const getStats = (req, res) => {
    Statistik.getStatus((err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(result[0]);
    });
};

module.exports = { getStats };