const candidateOnly = (req, res, next) => {
  if (req.user.role !== "candidate") {
    return res.status(403).json({
      success: false,
      message: "Candidate access only"
    });
  }

  next();
};

const recruiterOnly = (req, res, next) => {
  if (req.user.role !== "recruiter") {
    return res.status(403).json({
      success: false,
      message: "Recruiter access only"
    });
  }

  next();
};

module.exports = {
  candidateOnly,
  recruiterOnly
};