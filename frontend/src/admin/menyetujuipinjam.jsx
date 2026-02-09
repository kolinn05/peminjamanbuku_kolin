import React, { useState, useEffect } from "react";
import "./MenyetujuiPinjam.css"; 

const MenyetujuiPinjam = () => {
    const [antrean, setAntrean] = useState([]);

   const fetchPending = async () => {
    try {
        // Ganti port sesuai backend kamu (3000 atau 5000)
        const response = await fetch("http://localhost:3000/api/peminjaman/petugas");
        const data = await response.json();
        
        // REVISI: Langsung masukkan data tanpa filter manual lagi
        setAntrean(data); 
    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
};

    useEffect(() => {
        fetchPending();
    }, []);

   // Ganti bagian handleAction agar lebih rapi
const handleAction = async (id, statusBaru) => {
    if (!window.confirm(`Yakin ingin ${statusBaru} peminjaman ini?`)) return;

    try {
        const response = await fetch(`http://localhost:3000/api/peminjaman/status/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: statusBaru }),
        });

        if (response.ok) {
            alert(`Peminjaman telah ${statusBaru}`);
            fetchPending(); 
        }
    } catch (error) {
        alert("Gagal menghubungi server.");
    }
};
    return (
        <div className="approval-container">
            <h2 className="approval-title">Konfirmasi Persetujuan Pinjam</h2>
            <div className="approval-card">
                <table className="approval-table">
                    <thead className="thead-dark">
                        <tr>
                            <th>Nama Peminjam</th>
                            <th>Buku</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
<tbody>
    {antrean.length > 0 ? (
        antrean.map((item) => (
            <tr key={item.id}>
                <td>{item.nama_peminjam}</td>
                {/* Pakai nama_buku hasil JOIN agar tidak muncul angka ID saja */}
                <td>{item.nama_buku || "Buku ID: " + item.judul_buku}</td>
                <td>
                    <span className="badge-pending">{item.status || "Menunggu"}</span>
                </td>
                <td>
                    <button onClick={() => handleAction(item.id, "Dipinjam")}>Setujui</button>
                    <button onClick={() => handleAction(item.id, "Ditolak")}>Tolak</button>
                </td>
            </tr>
        ))
    ) : (
        <tr><td colSpan="4">Kosong</td></tr>
    )}
</tbody>
                </table>
            </div>
        </div>
    );
};

export default MenyetujuiPinjam;