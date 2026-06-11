const Company = require(
  "../models/Company"
);

const getCompanies = async (
  req,
  res
) => {
  try {
    const companies =
      await Company.find().sort({
        name: 1
      });

    res.status(200).json({
      success: true,
      count: companies.length,
      companies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const searchCompanies = async (
  req,
  res
) => {
  try {
    const keyword =
      req.query.keyword || "";

    const companies =
      await Company.find({
        name: {
          $regex: keyword,
          $options: "i"
        }
      });

    res.status(200).json({
      success: true,
      count: companies.length,
      companies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getCompanies,
  searchCompanies
};