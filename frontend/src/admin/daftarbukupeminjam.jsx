import React, { useState, useEffect } from "react";
import "./Daftarbukupeminjam.css"; // Kita buat CSS-nya di langkah berikutnya

const DaftarBukuPeminjam = () => {
    const [buku, setBuku] = useState([]);

    useEffect(() => {
        // Mengambil data buku dari backend
        fetch("http://localhost:3000/api/buku")
            .then((res) => res.json())
            .then((data) => setBuku(data))
            .catch((err) => console.error("Gagal memuat data buku:", err));
    }, []);

    return (
        <div className="peminjam-bg">
            <div className="peminjam-card">
                <div className="peminjam-header">
                    <h2>Daftar Koleksi Buku</h2>
                    <p>Silahkan lihat koleksi buku yang tersedia untuk dipinjam.</p>
                </div>
                
                <table className="peminjam-table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Judul Buku</th>
                            <th>Penulis</th>
                            <th>Stok</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {buku.length > 0 ? (
                            buku.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td className="text-bold">{item.judul}</td>
                                    <td>{item.penulis}</td>
                                    <td>{item.stok}</td>
                                    <td>
                                        <span className={item.stok > 0 ? "badge-ready" : "badge-empty"}>
                                            {item.stok > 0 ? "Tersedia" : "Kosong"}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="5">Mengambil data buku...</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DaftarBukuPeminjam;