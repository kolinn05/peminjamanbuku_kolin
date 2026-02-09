import { useEffect, useState } from "react";
import "./Kembalikanbuku.css";

const KembalikanBuku = () => {
  const [listPeminjaman, setListPeminjaman] = useState([]);
  const [form, setForm] = useState({
    peminjaman_id: "",
    tanggal_kembali: "",
  });

 useEffect(() => {
  fetch("http://localhost:3000/api/peminjaman")
    .then((res) => res.json())
    .then((data) => {
      console.log("DATA PEMINJAMAN:", data);

      const dipinjam = data.filter((p) =>
        String(p.status).toLowerCase().includes("pinjam")
      );

      console.log("DATA DIPINJAM:", dipinjam);
      setListPeminjaman(dipinjam);
    })
    .catch((err) => {
      console.error("Gagal ambil data peminjaman:", err);
    });
}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.peminjaman_id || !form.tanggal_kembali) {
      alert("Lengkapi data terlebih dahulu!");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/pengembalian", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Gagal menyimpan pengembalian");

      alert("Buku berhasil dikembalikan!");
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menyimpan data");
    }
  };

  return (
    <div className="peminjaman-page">
      <div className="peminjaman-card">
        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Form Pengembalian Buku
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="peminjaman-group">
            <label>Pilih Buku yang Sedang Anda Pinjam</label>
        <select
  required
  value={form.peminjaman_id}
  onChange={(e) =>
    setForm({ ...form, peminjaman_id: e.target.value })
  }
  style={{ width: "100%", padding: "10px", borderRadius: "8px" }}
>

  <option value="">-- Pilih Data Pinjaman --</option>

  {listPeminjaman.length === 0 ? (
    <option disabled>Tidak ada data peminjaman</option>
  ) : (
    listPeminjaman.map((p) => (
      <option key={p.id} value={p.id}>
        {p.nama_peminjam} - {p.judul_buku || p.nama_buku}
      </option>
    ))
  )}
</select>

          </div>

          <div className="peminjaman-group" style={{ marginTop: "15px" }}>
            <label>Tanggal Kembali</label>
            <input
              type="date"
              required
              value={form.tanggal_kembali}
              onChange={(e) =>
                setForm({ ...form, tanggal_kembali: e.target.value })
              }
              style={{ width: "100%", padding: "10px", borderRadius: "8px" }}
            />
          </div>

          <button
            className="peminjaman-btn"
            style={{ width: "100%", marginTop: "20px" }}
          >
            SIMPAN PENGEMBALIAN
          </button>
        </form>
      </div>
    </div>
  );
};

export default KembalikanBuku;
