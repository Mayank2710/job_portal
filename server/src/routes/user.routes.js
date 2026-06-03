const express = require("express");

const {
  getProfile,
  updateProfile,
} = require("../controllers/user.controller");

const { isAuthenticated } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/profile", isAuthenticated, getProfile);

router.put("/profile", isAuthenticated, updateProfile);

module.exports = router;