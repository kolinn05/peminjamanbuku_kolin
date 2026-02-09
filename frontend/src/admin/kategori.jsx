import { useEffect, useState } from "react";
import "./Kategori.css";

const Kategori = () => {
  const [categories, setCategories] = useState([]);
  const [namaKategori, setNamaKategori] = useState("");

  useEffect(() => {
    fetchKategori();
  }, []);

  const fetchKategori = async () => {
    const res = await fetch("http://localhost:3000/api/kategori");
    const data = await res.json();
    setCategories(data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:3000/api/kategori", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama_kategori: namaKategori })
    });
    setNamaKategori("");
    fetchKategori();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus kategori ini?")) return;
    await fetch(`http://localhost:3000/api/kategori/${id}`, {
      method: "DELETE"
    });
    fetchKategori();
  };

  const handleEdit = async (id, namaLama) => {
    const namaBaru = prompt("Ubah Nama Kategori:", namaLama);
    if (!namaBaru) return;

    await fetch(`http://localhost:3000/api/kategori/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama_kategori: namaBaru })
    });

    fetchKategori();
  };

  return (
    <div className="kategori-page-container">
      <h2>Kelola Kategori Buku</h2>

      <div className="kategori-form-card">
        <form onSubmit={handleAdd}>
          <div className="form-group">
            <label>Nama Kategori</label>
            <input
              type="text"
              value={namaKategori}
              onChange={(e) => setNamaKategori(e.target.value)}
              placeholder="Nama Kategori Baru"
              required
            />
          </div>
          <button className="btn-primary">Tambah Kategori</button>
        </form>
      </div>

      <table className="kategori-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Kategori</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((k) => (
            <tr key={k.id}>
              <td>{k.id}</td>
              <td>{k.nama_kategori}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(k.id, k.nama_kategori)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(k.id)}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Kategori;
