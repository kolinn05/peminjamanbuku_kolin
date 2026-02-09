import React, { useState, useEffect } from "react";
import "./Log.css";

const Log = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/logs");
        if (!response.ok) throw new Error("Gagal ambil data");
        const data = await response.json();
        setLogs(data);
      } catch (error) {
        console.error("Error:", error);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="log-container">
      <h2 className="log-header-title">Log Aktivitas Sistem</h2>
      <p className="log-subtitle">Riwayat aktivitas petugas dan peminjam.</p>
      
      <div className="table-card">
        <table className="log-table">
          <thead>
            <tr>
              <th>WAKTU</th>
              <th>USER</th>
              <th>AKTIVITAS</th>
            </tr>
          </thead>
          <tbody>
            {logs.length > 0 ? (
              logs.map((item) => (
                <tr key={item.id}>
                  <td className="timestamp">
                    {new Date(item.tanggal).toLocaleString("id-ID")}
                  </td>
                  <td>
                    <span className="user-badge">{item.nama_user || "System"}</span>
                  </td>
                  <td>{item.aksi}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="3" className="no-data">Belum ada aktivitas terekam.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Log;