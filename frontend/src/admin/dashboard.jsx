import React, { useState, useEffect } from "react";
import "../App.css"; 

const Dashboard = () => {
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("username");

    const [statistik, setStatistik] = useState({ 
        totalBuku: 0, 
        totalUser: 0, 
        totalPinjam: 0 
    });

    useEffect(() => {
        fetch("http://localhost:3000/api/statistik")
            .then((res) => {
                if (!res.ok) throw new Error("Gagal ambil data");
                return res.json();
            })
            .then((data) => {
                setStatistik(data);
            })
            .catch((err) => {
                console.error("Error statistik:", err);
            });
    }, []);

    return (
            <div style={{ padding: "20px" }}>
                <h2>Selamat Datang, {username || "User"}!</h2>
                <p>Anda masuk sebagai: <b style={{ color: "blue" }}>{role || "Guest"}</b></p>
                <hr />

                <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
                    <div style={cardStyle}>
                        <h3>📚 Total Buku</h3>
                        <p style={numberStyle}>{statistik.totalBuku}</p>
                    </div>
                    <div style={cardStyle}>
                        <h3>👥 Total User</h3>
                        <p style={numberStyle}>{statistik.totalUser}</p>
                    </div>
                    <div style={cardStyle}>
                        <h3>🔄 Sedang Dipinjam</h3>
                        <p style={numberStyle}>{statistik.totalPinjam}</p>
                    </div>
                </div>
            </div>

    );
};


const cardStyle = {
    padding: "20px",
    background: "#f8f9fa",
    borderRadius: "10px",
    flex: 1,
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const numberStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    margin: "10px 0"
};

export default Dashboard;