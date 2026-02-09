import { useEffect, useState } from "react";
import "./pengembalian.css";

const Pengembalian = () => {
    const [listPeminjaman, setListPeminjaman] = useState([]);
    const [listPengembalian, setListPengembalian] = useState([]);
    const [form, setForm] = useState({ peminjaman_id: "", tanggal_kembali: "", denda: 0, status: "Tepat Waktu" });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const resPeminjaman = await fetch("http://localhost:3000/api/peminjaman");
        setListPeminjaman(await resPeminjaman.json());
        
        const resPengembalian = await fetch("http://localhost:3000/api/pengembalian");
        setListPengembalian(await resPengembalian.json());
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch("http://localhost:3000/api/pengembalian", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });
        alert("Berhasil!");
        fetchData();
    };

    const handleDelete = async (id) => {
        if (window.confirm("Hapus data ini?")) {
            await fetch(`http://localhost:3000/api/pengembalian/${id}`, { method: "DELETE" });
            fetchData();
        }
    };

    return (
        <div className="peminjaman-page">
            <div className="peminjaman-card">
                <h3>Form Pengembalian Buku</h3>
                <form onSubmit={handleSubmit}>
                    <div className="peminjaman-group">
                        <label>Pilih Peminjaman</label>
                        <select onChange={(e) => setForm({...form, peminjaman_id: e.target.value})}>
                            <option value="">-- Pilih Data Peminjam --</option>
                            {listPeminjaman.map(p => (
                                <option key={p.id} value={p.id}>{p.nama_peminjam} - {p.judul_buku}</option>
                            ))}
                        </select>
                    </div>
                    <div className="peminjaman-group">
                        <label>Tanggal Kembali</label>
                        <input type="date" onChange={(e) => setForm({...form, tanggal_kembali: e.target.value})} />
                    </div>
                    <button className="peminjaman-btn">SIMPAN DATA</button>
                </form>
            </div>

            <div className="peminjaman-card">
                <h3>Riwayat Pengembalian</h3>
                <table className="peminjaman-table">
                    <thead>
                        <tr><th>Peminjam</th><th>Buku</th><th>Tanggal</th><th>Aksi</th></tr>
                    </thead>
                    <tbody>
                        {listPengembalian.map((pk) => (
                            <tr key={pk.id}>
                                <td>{pk.nama_peminjam}</td>
                                <td>{pk.judul_buku}</td>
                                <td>{pk.tanggal_kembali}</td>
                                <td>
                                    <button className="btn-hapus" onClick={() => handleDelete(pk.id)}>Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Pengembalian;