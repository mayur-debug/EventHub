const express = require("express");

const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  createEvent,
  getOrganizationEvents,
} = require(
  "../controllers/eventController"
);


// CREATE EVENT

router.post(
  "/organization/:organizationId",
  protect,
  createEvent
);


// GET ORGANIZATION EVENTS

router.get(
  "/organization/:organizationId",
  protect,
  getOrganizationEvents
);


module.exports = router;