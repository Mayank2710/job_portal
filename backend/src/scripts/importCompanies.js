require("dotenv").config();

const connectDB = require(
  "../config/db"
);

const Company = require(
  "../modules/company/models/Company"
);

const companies = require(
  "../../data/companies.json"
);

const importData = async () => {
  try {
    await connectDB();

    await Company.deleteMany();

    await Company.insertMany(
      companies
    );

    console.log(
      `${companies.length} companies imported successfully`
    );

    process.exit();
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

importData();