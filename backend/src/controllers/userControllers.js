const Users = require("../models/users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const koneksi = require("../models/db");

const createLog = (id_user, aksi) => {
    const q = "INSERT INTO log_aktivitas (id_user, aksi, tanggal) VALUES (?, ?, NOW())";
    koneksi.query(q, [id_user, aksi], (err) => {
        if (err) console.error("Gagal log:", err.message);
    });
};

const login = (req, res) => {
    const { username, password, role } = req.body;

    Users.selectUsersByUsername(username, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "User tidak ditemukan" });

        const user = result[0];

        
        if (user.role.toLowerCase() !== role.toLowerCase()) {
            return res.status(403).json({ message: "Role salah!" });
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: "Password salah!" });

        const token = jwt.sign({ id: user.id, role: user.role }, "rahasia_banget", { expiresIn: "24h" });

        createLog(user.id, "Login Berhasil");

        res.status(200).json({
            token,
            role: user.role,
            id_user: user.id,
            username: user.username
        });
    });
};

const storeUsers = (req, res) => {
    const { username, password, role } = req.body; 
    Users.insertUsers(username, password, role, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Berhasil disimpan" });
    });
};

const index = (req, res) => {
    Users.selectUsers((err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
};

const showUsers = (req, res) => {
    const { id } = req.params;
    Users.selectUsersById(id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result[0]);
    });
};

const updateUsers = (req, res) => {
    const { id } = req.params;
    const { username, password, role } = req.body;
    Users.updateUsers(id, username, password, role, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Data berhasil dirubah" });
    });
};

const destroyUsers = (req, res) => {
    const { id } = req.params;
    Users.deleteUsers(id, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Data berhasil dihapus" });
    });
};

module.exports = { login, index, storeUsers, showUsers, updateUsers, destroyUsers };