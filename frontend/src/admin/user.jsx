import React, { useState } from "react";
import "./User.css";

const User = () => {
  // 1. State untuk menampung input dari form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");

  // 2. State untuk list data user (untuk simulasi)
  const [users, setUsers] = useState([
    { id: 1, username: "kolinengelia", role: "admin" }
  ]);

  // FUNGSI TAMBAH USER
  const handleTambah = (e) => {
    e.preventDefault(); // Supaya halaman tidak reload saat submit
    if (!username || !password) return alert("Isi semua data!");

    const newUser = {
      id: Date.now(),
      username: username,
      role: role
    };

    setUsers([...users, newUser]); // Masukkan user baru ke tabel
    setUsername(""); // Kosongkan form setelah input
    setPassword("");
  };

  // FUNGSI HAPUS USER
  const handleHapus = (id) => {
    if (window.confirm("Yakin mau hapus user ini?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="main-layout"> {/* Gunakan class dari App.css kamu */}
      <div className="user-page-container">
        <h2>Kelola Data User</h2>
        
        <div className="form-user-card">
          <form onSubmit={handleTambah}>
            <div className="form-group">
              <label>Username</label>
              <input 
                type="text" 
                placeholder="Masukkan Username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Masukkan Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="admin">Admin</option>
                <option value="petugas">Petugas</option>
                <option value="peminjam">Peminjam</option>
              </select>
            </div>
            <button type="submit" className="btn-primary">Tambah User</button>
          </form>
        </div>
        
        <table className="user-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.role}</td>
                <td>
                  <button className="btn-edit">Edit</button>
                  <button className="btn-delete">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default User;