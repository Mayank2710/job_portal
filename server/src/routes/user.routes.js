const express = require("express");

const { getProfile } = require("../controllers/user.controller");
const { isAuthenticated } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/profile", isAuthenticated, getProfile);

module.exports = router;