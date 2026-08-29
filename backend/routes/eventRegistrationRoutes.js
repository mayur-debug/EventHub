const express = require("express");

const router = express.Router();

const protect =
  require("../middleware/authMiddleware");


const {
  registerForEvent,
  cancelRegistration,
  getEventParticipants,
  getMyRegistration,
} = require(
  "../controllers/eventRegistrationController"
);


// =========================
// REGISTER
// =========================

router.post(
  "/:eventId/register",
  protect,
  registerForEvent
);


// =========================
// CANCEL REGISTRATION
// =========================

router.delete(
  "/:eventId/register",
  protect,
  cancelRegistration
);


// =========================
// CHECK MY REGISTRATION
// =========================

router.get(
  "/:eventId/my-registration",
  protect,
  getMyRegistration
);


// =========================
// GET PARTICIPANTS
// =========================

router.get(
  "/:eventId/participants",
  protect,
  getEventParticipants
);


module.exports = router;