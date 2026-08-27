const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createEvent,
} = require("../controllers/eventController");


router.post(
  "/organization/:organizationId",
  protect,
  createEvent
);

module.exports = router;