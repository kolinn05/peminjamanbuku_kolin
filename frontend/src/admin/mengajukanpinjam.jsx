import React, { useState, useEffect } from "react";
import "./Mengajukanpinjam.css";

const MengajukanPinjam = () => {
    const [bukuList, setBukuList] = useState([]);
    const [formData, setFormData] = useState({
        nama_peminjam: "",
        judul_buku: "",
        tanggal_pinjam: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        // Mengambil daftar buku agar user bisa memilih buku yang ada di DB
        fetch("http://localhost:3000/api/buku")
            .then(res => res.json())
            .then(data => setBukuList(data))
            .catch(err => console.error("Gagal muat buku", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch("http://localhost:3000/api/peminjaman", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            alert("Berhasil mengajukan! Silahkan tunggu persetujuan Petugas.");
            setFormData({ ...formData, judul_buku: "" });
        }
    };

    return (
        <div className="pinjam-bg">
            <div className="pinjam-card">
                <h2 className="pinjam-title">Form Pengajuan Pinjam Buku</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nama Anda</label>
                        <input 
                            type="text" 
                            className="form-input"
                            onChange={(e) => setFormData({...formData, nama_peminjam: e.target.value})}
                            required 
                        />
                    </div>
                    <div className="form-group">
                        <label>Pilih Buku</label>
                        <select 
                            className="form-input"
                            value={formData.judul_buku}
                            onChange={(e) => setFormData({...formData, judul_buku: e.target.value})}
                            required
                        >
                            <option value="">-- Pilih Buku --</option>
                            {bukuList.map(buku => (
                                <option key={buku.id} value={buku.id}>{buku.judul}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Tanggal Pinjam</label>
                        <input 
                            type="date" 
                            className="form-input"
                            value={formData.tanggal_pinjam}
                            onChange={(e) => setFormData({...formData, tanggal_pinjam: e.target.value})}
                        />
                    </div>
                    <button type="submit" className="btn-ajukan">KIRIM PENGAJUAN</button>
                </form>
            </div>
        </div>
    );
};

export default MengajukanPinjam;