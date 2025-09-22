const express = require("express");
const router = express.Router();
const { login, logout }  = require("./models");

router.post("/login", login);
router.post("/logout", logout);

module.exports = router;