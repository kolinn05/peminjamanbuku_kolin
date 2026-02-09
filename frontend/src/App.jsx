import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'; 
import Login from "./admin/login";
import Dashboard from "./admin/dashboard";
import Peminjaman from "./admin/peminjaman"; 
import Buku from "./admin/buku";
import Pengembalian from "./admin/pengembalian";
import User from "./admin/user";
import Kategori from "./admin/kategori";
import Log from "./admin/log";
import Laporan from "./admin/laporan";
import Layout from "./admin/Layout"; 
import MenyetujuiPinjam from "./admin/menyetujuipinjam";
import DaftarBukuPeminjam from "./admin/daftarbukupeminjam";
import MengajukanPinjam from "./admin/mengajukanpinjam";
import KembalikanBuku from "./admin/kembalikanbuku";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/peminjaman" element={<Peminjaman />} />
          <Route path="/buku" element={<Buku />} />
          <Route path="/pengembalian" element={<Pengembalian />} />
          <Route path="/user" element={<User />} />
          <Route path="/kategori" element={<Kategori />} />
          <Route path="/log" element={<Log/>} />
          <Route path="/laporan" element={<Laporan />} />
          <Route path="/menyetujui-pinjam" element={<MenyetujuiPinjam />} />
          <Route path="/daftar-buku" element={<DaftarBukuPeminjam />} />
          <Route path="/pinjam-saya" element={<MengajukanPinjam />} />
          <Route path="/kembalikan" element={<KembalikanBuku />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;