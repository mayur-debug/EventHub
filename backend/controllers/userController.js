const getMe = async (req, res) => {
  return res.json({
    success: true,
    user: {
      id: req.user._id,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      profilePhoto: req.user.profilePhoto,
      isEmailVerified: req.user.isEmailVerified,
    },
  });
};

module.exports = {
  getMe,
};