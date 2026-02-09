const express = require("express");
const router = express.Router();
const logControllers = require("../controllers/logControllers");

router.get("/", logControllers.getLogs); 

module.exports = router;