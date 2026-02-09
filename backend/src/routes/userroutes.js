const express = require("express");
const router = express.Router();

const userControllers = require('../controllers/userControllers');
const kategoriControllers = require("../controllers/kategoriControllers");
const bukuControllers = require("../controllers/bukuControllers");
const peminjamanControllers = require("../controllers/peminjamanControllers");
const pengembalianControllers = require("../controllers/pengembalianControllers");

const peminjamanRoutes = require("./peminjamanroutes"); 
const pengembalianRoutes = require("./pengembalianroutes");
const logRoutes = require("./logroutes");

router.post('/login', userControllers.login);
router.get("/users", userControllers.index);
router.post("/users", userControllers.storeUsers);

router.get("/kategori", kategoriControllers.index);
router.post("/kategori", kategoriControllers.storeKategori); 
router.put("/kategori/:id", kategoriControllers.updateKategori);
router.delete("/kategori/:id", kategoriControllers.destroyKategori);

router.get("/buku", bukuControllers.index);
router.post("/buku", bukuControllers.storeBuku);
router.put("/buku/:id", bukuControllers.updateBuku);
router.delete("/buku/:id", bukuControllers.destroyBuku);

router.use("/peminjaman", peminjamanRoutes); 
router.get("/peminjaman", peminjamanControllers.index);
router.get("/peminjaman/petugas", peminjamanControllers.getPersetujuan);
router.put("/peminjaman/status/:id", peminjamanControllers.updateStatus);
router.delete("/peminjaman/:id", peminjamanControllers.destroyPeminjaman); 
router.post("/peminjaman", peminjamanControllers.storePeminjaman);

router.use("/pengembalian", pengembalianRoutes);
router.post("/pengembalian", pengembalianControllers.storePengembalian);

router.use("/logs", logRoutes);

module.exports = router;