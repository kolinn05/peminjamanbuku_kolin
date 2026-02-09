const express = require("express");
const router = express.Router();
const controllers = require("../controllers/pengembalianControllers");


router.get("/", controllers.getPengembalian);
router.post("/", controllers.storePengembalian);
router.delete("/:id", controllers.destroyPengembalian);

module.exports = router;