const bukuControllers = require('../controllers/bukuControllers');
const router = require('./userroutes');

router.get("/buku", bukuControllers.index);
router.post("/buku", bukuControllers.storeBuku);
router.put("/buku/:id", bukuControllers.updateBuku);
router.delete("/buku/:id", bukuControllers.destroyBuku);

module.exports = router;