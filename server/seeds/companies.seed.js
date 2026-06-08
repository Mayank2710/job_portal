const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Company = require("../src/models/company.model");
const User = require("../src/models/user.model");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const companies = [];

fs.createReadStream(
  path.join(__dirname, "../data/companies_dataset.csv")
)
  .pipe(csv())
  .on("data", (row) => {
    companies.push({
      name: row.name,
      description: row.description,
      website: row.website,
      location: row.location,
    });
  })
  .on("end", async () => {
    try {
      const recruiter = await User.findOne({ role: "recruiter" });

      if (!recruiter) {
        throw new Error("Create at least one recruiter before seeding companies");
      }

      const docs = companies.map((company) => ({
        ...company,
        userId: recruiter._id,
      }));

      await Company.insertMany(docs, { ordered: false });

      console.log(
        `${docs.length} companies imported successfully`
      );

      process.exit();
    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  });
