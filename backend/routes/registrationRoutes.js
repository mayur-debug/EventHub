const express = require("express");

const router =
  express.Router();

const protect =
  require("../middleware/authMiddleware");

const {
  registerForEvent,
  checkRegistration,
   getMyRegistrations,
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

// =========================
// MY REGISTERED EVENTS
// =========================

router.get(
  "/my-events",
  protect,
  getMyRegistrations
);

module.exports = router;