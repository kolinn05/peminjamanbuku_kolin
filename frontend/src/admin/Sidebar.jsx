import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
    const role = localStorage.getItem("role"); 
    const navigate = useNavigate();
    
    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    }

    return (
        <div className="sidebar">
            <h2 className="sidebar-title">PERPUSTAKAAN</h2>
            <hr />
            <nav className="sidebar-nav">
                <Link to="/dashboard">Dashboard</Link>

                {role === 'admin' && (
                    <>
                        <Link to="/user">Kelola User</Link>
                        <Link to="/buku">Kelola Buku</Link>
                        <Link to="/kategori">Kelola Kategori</Link>
                        <Link to="/peminjaman">Data Peminjaman</Link>
                        <Link to="/pengembalian">Data Pengembalian</Link>
                        <Link to="/log">Log Aktivitas</Link>
                    </>
                )}

                {role === 'petugas' && (
                    <>
                        <Link to="/peminjaman">Menyetujui Pinjam</Link>
                        <Link to="/pengembalian">Pantau Pengembalian</Link>
                        <Link to="/laporan">Cetak Laporan</Link>
                    </>
                )}

                {role === 'peminjam' && (
                    <>
                        <Link to="/daftar-buku">Daftar Buku</Link>
                        <Link to="/pinjam-saya">Mengajukan Peminjaman</Link>
                        <Link to="/kembalikan">Mengembalikan Buku</Link>
                    </>
                )}
            </nav>

            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
};

export default Sidebar;