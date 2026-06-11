const express = require("express");

const {
  register,
  login,
  getCurrentUser
} = require("../controllers/authController");

const {
  protect
} = require("../../../middleware/authMiddleware");

const {
  candidateOnly,
  recruiterOnly
} = require("../../../middleware/roleMiddleware");

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get(
  "/me",
  protect,
  getCurrentUser
);

router.get(
  "/candidate-test",
  protect,
  candidateOnly,
  (req, res) => {
    res.json({
      success: true,
      message: "Candidate route accessed"
    });
  }
);

router.get(
  "/recruiter-test",
  protect,
  recruiterOnly,
  (req, res) => {
    res.json({
      success: true,
      message: "Recruiter route accessed"
    });
  }
);

module.exports = router;