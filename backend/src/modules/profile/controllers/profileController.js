const User = require(
  "../../auth/models/User"
);

const asyncHandler = require(
  "../../../utils/asyncHandler"
);

const getProfile = asyncHandler(
  async (req, res) => {
    const user = await User.findById(
      req.user._id
    ).select("-password");

    res.status(200).json({
      success: true,
      profile: user
    });
  }
);

const updateProfile = asyncHandler(
  async (req, res) => {
    const {
      fullName,
      phone,
      location,
      bio,
      skills
    } = req.body;

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (fullName !== undefined) {
      user.fullName = fullName;
    }

    if (phone !== undefined) {
      user.phone = phone;
    }

    if (location !== undefined) {
      user.location = location;
    }

    if (bio !== undefined) {
      user.bio = bio;
    }

    if (skills !== undefined) {
      user.skills = skills
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    await user.save();

    const updatedUser =
      await User.findById(user._id).select(
        "-password"
      );

    res.status(200).json({
      success: true,
      message:
        "Profile updated successfully",
      profile: updatedUser
    });
  }
);

const uploadResumeFile =
  asyncHandler(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file required"
      });
    }

    const user = await User.findById(
      req.user._id
    );

    user.resume = req.file.filename;

    await user.save();

    res.status(200).json({
      success: true,
      message:
        "Resume uploaded successfully",
      resume: req.file.filename
    });
  });

const viewResume = asyncHandler(
  async (req, res) => {
    const user = await User.findById(
      req.user._id
    );

    if (!user.resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found"
      });
    }

    res.status(200).json({
      success: true,
      resumeUrl: `${req.protocol}://${req.get(
        "host"
      )}/uploads/resumes/${user.resume}`
    });
  }
);

module.exports = {
  getProfile,
  updateProfile,
  uploadResumeFile,
  viewResume
};