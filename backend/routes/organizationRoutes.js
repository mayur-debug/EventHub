const express = require("express");

const {
  createOrganization,
  getMyOrganizations,
  getOrganizationById,
  getOrganizationMembers,
  inviteMember,
  getMyInvitations,
  acceptInvitation,
  rejectInvitation,
} = require(
  "../controllers/organizationController"
);

const protect = require(
  "../middleware/authMiddleware"
);

const router = express.Router();


/* ================================
   MY ORGANIZATIONS
================================ */

router.get(
  "/my",
  protect,
  getMyOrganizations
);


/* ================================
   MY INVITATIONS
================================ */

router.get(
  "/invitations",
  protect,
  getMyInvitations
);

router.patch(
  "/invitations/:invitationId/accept",
  protect,
  acceptInvitation
);

router.patch(
  "/invitations/:invitationId/reject",
  protect,
  rejectInvitation
);


/* ================================
   CREATE ORGANIZATION
================================ */

router.post(
  "/",
  protect,
  createOrganization
);


/* ================================
   ORGANIZATION MEMBER ROUTES
================================ */

router.get(
  "/:organizationId/members",
  protect,
  getOrganizationMembers
);

router.post(
  "/:organizationId/invite",
  protect,
  inviteMember
);


/* ================================
   SINGLE ORGANIZATION
================================ */

router.get(
  "/:organizationId",
  protect,
  getOrganizationById
);


module.exports = router;