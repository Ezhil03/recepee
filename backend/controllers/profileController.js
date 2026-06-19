const User = require("../models/User");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("-password")
      .populate("favorites");

    res.json(user);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, bio, profilePic } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        bio,
        profilePic,
      },
      {
        new: true,
      }
    ).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};