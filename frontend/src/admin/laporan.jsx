import React, { useState, useEffect } from "react";
import "./Laporan.css";

const LaporanPetugas = () => {
    const [dataLaporan, setDataLaporan] = useState([]);

    useEffect(() => {
        // Mengambil data dari endpoint index (Admin/Semua)
        fetch("http://localhost:3000/api/peminjaman")
            .then((res) => res.json())
            .then((data) => setDataLaporan(data))
            .catch((err) => console.error("Gagal muat data:", err));
    }, []);

    return (
        <div className="laporan-container">
            <div className="laporan-card">
                <h2 className="laporan-title">Laporan Riwayat Peminjaman Buku</h2>
                
                <table className="laporan-table">
                    <thead>
                        <tr>
                            <th>Peminjam</th>
                            <th>Buku</th>
                            <th>Tanggal Pinjam</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dataLaporan.length > 0 ? (
                            dataLaporan.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.nama_peminjam}</td>
                                    {/* Sesuai DB kamu: judul_buku berisi ID, nama_buku berisi Judul */}
                                    <td>{item.nama_buku || item.judul_buku}</td>
                                    <td>{item.tanggal_pinjam}</td>
                                    <td>
                                        <b style={{ color: item.status === 'Dipinjam' ? '#8a6d3b' : '#555' }}>
                                            {item.status || "Menunggu"}
                                        </b>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">Tidak ada data untuk dilaporkan.</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <button className="btn-cetak-laporan" onClick={() => window.print()}>
                    CETAK LAPORAN (PDF)
                </button>
            </div>
        </div>
    );
};

export default LaporanPetugas;