const express = require("express");
const router = express.Router();
const { createDonor, getDonors, deleteDonor } = require("../controllers/donorController");
const auth = require("../middleware/auth");

router.post("/", createDonor);
router.get("/", getDonors);
router.delete("/:id", auth, deleteDonor);

module.exports = router;
