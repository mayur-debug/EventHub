const express = require("express");

const router =
  express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  registerForEvent,
  checkRegistration,
} = require(
  "../controllers/registrationController"
);


// Register

router.post(
  "/events/:eventId/register",
  protect,
  registerForEvent
);


// Check registration

router.get(
  "/events/:eventId/registration",
  protect,
  checkRegistration
);


module.exports = router;