const express = require("express");

const {
  getCompanies,
  searchCompanies
} = require(
  "../controllers/companyController"
);

const router = express.Router();

router.get(
  "/",
  getCompanies
);

router.get(
  "/search",
  searchCompanies
);

module.exports = router;