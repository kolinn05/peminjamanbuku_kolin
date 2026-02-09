const express = require("express");
const router = express.Router();
const kategoriControllers = require("../controllers/kategoriControllers");

router.get("/", kategoriControllers.index);
router.post("/", kategoriControllers.storeKategori);
router.put("/:id", kategoriControllers.updateKategori);
router.delete("/:id", kategoriControllers.destroyKategori);

module.exports = router;