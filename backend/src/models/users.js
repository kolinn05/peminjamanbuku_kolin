const koneksi = require("./db");
const bcrypt = require("bcryptjs");

const selectUsers = (callback) => {
    const q = "SELECT id, username, role FROM users";
    koneksi.query(q, callback);
};

const selectUsersByUsername = (username, callback) => {
    const q = "SELECT id, username, password, role FROM users WHERE username = ?";
    koneksi.query(q, [username], callback);
};

const insertUsers = (username, password, role, callback) => {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const q = "INSERT INTO users (username, password, role) VALUES (?,?,?)";
    koneksi.query(q, [username, hashedPassword, role], callback);
};

const selectUsersById = (id, callback) => {
    const q = "SELECT id, username, role FROM users WHERE id = ?";
    koneksi.query(q, [id], callback);
};

const updateUsers = (id, username, password, role, callback) => {
    if (password) {
        const hashedPassword = bcrypt.hashSync(password, 10);
        const q = "UPDATE users SET username=?, password=?, role=? WHERE id=?";
        koneksi.query(q, [username, hashedPassword, role, id], callback);
    } else {
        const q = "UPDATE users SET username=?, role=? WHERE id=?";
        koneksi.query(q, [username, role, id], callback);
    }
};

const deleteUsers = (id, callback) => {
    const q = "DELETE FROM users WHERE id = ?";
    koneksi.query(q, [id], callback);
};

module.exports = { 
    selectUsers, 
    selectUsersByUsername,
    insertUsers,
    selectUsersById, 
    updateUsers, 
    deleteUsers 
};