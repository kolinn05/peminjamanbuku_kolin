import { useEffect, useState } from "react";
import "./peminjaman.css";

const Peminjaman = () => {
  const [nama, setNama] = useState("");
  const [bukuId, setBukuId] = useState("");
  const [books, setBooks] = useState([]);
  const [riwayat, setRiwayat] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchBooks();
    fetchRiwayat();
  }, []);

  const fetchBooks = async () => {
    const res = await fetch("http://localhost:3000/api/buku");
    const data = await res.json();
    setBooks(data);
  };

  const fetchRiwayat = async () => {
    const res = await fetch("http://localhost:3000/api/peminjaman");
    const data = await res.json();
    setRiwayat(data);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  

  const url = editId 
    ? `http://localhost:3000/api/peminjaman/${editId}` 
    : "http://localhost:3000/api/peminjaman";
  
  const method = editId ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama_peminjam: nama,
        buku_id: bukuId,
      }),
    });

    if (res.ok) {
      alert("Berhasil!");
      setNama("");
      setBukuId("");
      setEditId(null);
      fetchRiwayat();
    } else {
      const errData = await res.json();
      alert("Gagal: " + errData.error);
    }
  } catch (error) {
    alert("Server tidak merespon");
  }
};

  const handleEdit = (item) => {
    setEditId(item.id);
    setNama(item.nama_peminjam);
    setBukuId(item.buku_id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus data ini?")) {
      await fetch(`http://localhost:3000/api/peminjaman/${id}`, { method: "DELETE" });
      fetchRiwayat();
    }
  };

  return (
    <div className="peminjaman-page">
      <div className="peminjaman-card">
        <h3>{editId ? "Edit Peminjaman" : "Form Peminjaman"}</h3>
        <form onSubmit={handleSubmit}>
          <div className="peminjaman-group">
            <label>Nama Peminjam</label>
            <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama..." />
          </div>
          <div className="peminjaman-group">
            <label>Buku</label>
            <select value={bukuId} onChange={(e) => setBukuId(e.target.value)}>
              <option value="">-- Pilih Buku --</option>
              {books.map((b) => <option key={b.id} value={b.id}>{b.judul}</option>)}
            </select>
          </div>
          <button className="peminjaman-btn">{editId ? "UPDATE DATA" : "SIMPAN DATA"}</button>
        </form>
      </div>

      <div className="peminjaman-card">
        <h3>Daftar Riwayat Peminjaman</h3>
        <table className="peminjaman-table">
          <thead>
            <tr><th>Nama</th><th>Buku</th><th>Status</th><th>Aksi</th></tr>
          </thead>
<tbody>
  {riwayat.map((r) => (
    <tr key={r.id}>
      <td>{r.nama_peminjam}</td>
      {/* Pakai r.judul_buku karena itu nama kolom di database kamu */}
      <td>{r.judul_buku || "-"}</td> 
      <td>
        <span className="status-badge" style={{background: '#fff3cd', padding: '5px 10px', borderRadius: '5px', color: '#856404', fontWeight: 'bold'}}>
          {r.status || "Dipinjam"}
        </span>
      </td>
      <td>
        <button className="btn-edit" onClick={() => handleEdit(r)}>Edit</button>
        <button className="btn-hapus" onClick={() => handleDelete(r.id)}>Hapus</button>
      </td>
    </tr>
  ))}
</tbody>
        </table>
      </div>
    </div>
  );
};

export default Peminjaman;