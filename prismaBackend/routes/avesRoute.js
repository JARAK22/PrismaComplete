const avesController = require("../controllers/avesController");
const express = require("express");
const router = express.Router();

router.get("/aves", avesController.getAves);
router.get("/ave/:id", avesController.getAve);
router.post("/aves", avesController.createAve);
router.put("/ave/:id", avesController.updateAve);
router.delete("/ave/:id", avesController.deleteAve);

module.exports = router;