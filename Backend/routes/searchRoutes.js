const express = require("express");
const router = express.Router();

const { searchLocation } = require("../controller/search.controller");

router.post("/search", searchLocation);

module.exports = router;
