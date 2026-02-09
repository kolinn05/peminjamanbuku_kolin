const express = require("express");
const router = express.Router();
const peminjamanControllers = require("../controllers/peminjamanControllers");
const { verifikasiToken, isPetugas } = require("../middleware/authMiddleware");

// Akses: GET http://localhost:3000/api/peminjaman
router.get("/", peminjamanControllers.index); 

// Akses: POST http://localhost:3000/api/peminjaman
router.post("/", peminjamanControllers.storePeminjaman);

// Tambahkan route DELETE
router.delete("/:id", peminjamanControllers.destroyPeminjaman);

// Pastikan PUT mengarah ke fungsi yang benar
router.put("/:id", peminjamanControllers.updateStatus);

module.exports = router;