const jwt = require('jsonwebtoken');

const verifikasiToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({ message: "Akses ditolak, token tidak ada" });
    }


    jwt.verify(token, 'rahasia_banget', (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Token tidak valid atau kadaluarsa" });
        }
        req.user = decoded; 
        next();
    });
};

const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Akses khusus Admin!" });
    }
    next();
};

const isPetugas = (req, res, next) => {
    if (req.user.role !== 'petugas' && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Akses khusus Petugas atau Admin!" });
    }
    next();
};

module.exports = { verifikasiToken, isAdmin, isPetugas };