const express = require("express");

const {
  createOrganization,
  getMyOrganizations,
  getOrganizationById,
} = require("../controllers/organizationController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

/* ================================
   CREATE ORGANIZATION
================================ */

router.post(
  "/",
  protect,
  createOrganization
);

/* ================================
   GET MY ORGANIZATIONS
================================ */

router.get(
  "/my",
  protect,
  getMyOrganizations
);

/* ================================
   GET SINGLE ORGANIZATION
================================ */

router.get(
  "/:organizationId",
  protect,
  getOrganizationById
);

module.exports = router;