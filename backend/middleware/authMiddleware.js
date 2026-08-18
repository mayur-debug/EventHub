const User = require("../models/User");
const { verifyAccessToken } = require("../utils/auth");

const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const token = authorization.split(" ")[1];

    const decoded = verifyAccessToken(token);

    const user = await User.findById(decoded.userId);

    if (!user || user.accountStatus !== "active") {
      return res.status(401).json({
        success: false,
        message: "User authentication failed",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
};

module.exports = protect;