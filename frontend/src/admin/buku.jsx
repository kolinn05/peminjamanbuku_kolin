import { useEffect, useState } from "react";
import "./Buku.css";

const Buku = () => {
  const [books, setBooks] = useState([]);
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [stok, setStok] = useState("");

  // Fungsi untuk mengambil data dari backend
  const fetchBooks = () => {
    fetch("http://localhost:3000/api/buku")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Gagal ambil data:", err));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ===== TAMBAH =====
  const handleTambah = async (e) => {
    e.preventDefault();
    
    const loggedInUserId = localStorage.getItem("userId"); 

    // REVISI: Gunakan nama variabel state yang benar (judul, penulis, stok)
    const dataBuku = {
        judul: judul, 
        penulis: penulis,
        stok: stok,
        id_kategori: 1, // Berikan default atau buatkan input kategori
        adminId: loggedInUserId 
    };

    try {
        const response = await fetch("http://localhost:3000/api/buku", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dataBuku)
        });
        
        if (response.ok) {
            alert("Buku Berhasil Ditambah!");
            setJudul(""); setPenulis(""); setStok(""); // Kosongkan form
            fetchBooks(); // Refresh tabel agar data baru muncul
        }
    } catch (error) {
        console.error("Gagal tambah buku:", error);
    }
  };

  // ===== HAPUS (Koneksi ke DB) =====
  const handleHapus = async (id) => {
    if (window.confirm("Yakin hapus buku ini?")) {
      const adminId = localStorage.getItem("userId");
      try {
        const response = await fetch(`http://localhost:3000/api/buku/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ adminId }) // Kirim adminId agar tercatat di log
        });

        if (response.ok) {
          alert("Buku berhasil dihapus!");
          fetchBooks();
        }
      } catch (error) {
        console.error("Gagal hapus:", error);
      }
    }
  };

  // ===== EDIT (Koneksi ke DB) =====
  const handleEdit = async (buku) => {
    const judulBaru = prompt("Judul Buku", buku.judul);
    const penulisBaru = prompt("Penulis", buku.penulis);
    const stokBaru = prompt("Stok", buku.stok);
    const adminId = localStorage.getItem("userId");

    if (!judulBaru || !penulisBaru || !stokBaru) return;

    try {
      const response = await fetch(`http://localhost:3000/api/buku/${buku.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul: judulBaru,
          penulis: penulisBaru,
          stok: stokBaru,
          id_kategori: buku.id_kategori,
          adminId
        })
      });

      if (response.ok) {
        alert("Buku berhasil diupdate!");
        fetchBooks();
      }
    } catch (error) {
      console.error("Gagal update:", error);
    }
  };

  return (
    <div className="buku-container">
      <h2>Kelola Data Buku</h2>

      <form className="buku-form" onSubmit={handleTambah}>
        <input
          placeholder="Judul Buku"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          required
        />
        <input
          placeholder="Penulis"
          value={penulis}
          onChange={(e) => setPenulis(e.target.value)}
          required
        />
        <input
          placeholder="Stok"
          type="number"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">Tambah Buku</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Judul</th>
            <th>Penulis</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((b, i) => (
              <tr key={b.id}>
                <td>{i + 1}</td>
                <td>{b.judul}</td>
                <td>{b.penulis}</td>
                <td>{b.stok}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(b)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleHapus(b.id)}>Hapus</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>Data buku tidak tersedia</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Buku;