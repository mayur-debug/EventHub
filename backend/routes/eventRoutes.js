const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createEvent,
  getOrganizationEvents,
  getEventById,
  updateEvent,
  deleteEvent,
   cancelRegistration,
    getEventParticipants,
} = require("../controllers/eventController");


// =========================
// CREATE EVENT
// =========================

router.post(
  "/organization/:organizationId",
  protect,
  createEvent
);


// =========================
// GET ALL ORGANIZATION EVENTS
// =========================

router.get(
  "/organization/:organizationId",
  protect,
  getOrganizationEvents
);

// =========================
// GET EVENT PARTICIPANTS
// =========================

router.get(
  "/:eventId/participants",
  protect,
  getEventParticipants
);

// =========================
// GET SINGLE EVENT
// =========================

router.get(
  "/:eventId",
  protect,
  getEventById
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
// UPDATE EVENT
// =========================

router.put(
  "/:eventId",
  protect,
  updateEvent
);


// =========================
// DELETE EVENT
// =========================

router.delete(
  "/:eventId",
  protect,
  deleteEvent
);


module.exports = router;