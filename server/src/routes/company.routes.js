const express = require("express");

const {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
} = require("../controllers/company.controller");

const {
  isAuthenticated,
  isRecruiter,
} = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, createCompany);

router.get("/", getCompanies);

router.get("/:id", getCompanyById);

router.put("/:id", isAuthenticated, isRecruiter, updateCompany);

module.exports = router;
