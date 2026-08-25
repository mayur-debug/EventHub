const mongoose = require("mongoose");
const Organization = require("../models/Organization");
const OrganizationMember = require(
  "../models/OrganizationMember"
);

const createOrganization = async (req, res) => {
  try {
    console.log("CREATE ORGANIZATION BODY:", req.body);
    console.log("CREATE ORGANIZATION USER:", req.user);

    const {
      name,
      description,
      website,
      email,
      phone,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Organization name is required",
      });
    }

    const baseSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const slug = `${baseSlug}-${Date.now()}`;

    const organization = await Organization.create({
      name,
      slug,
      description: description || "",
      website: website || "",
      email: email || "",
      phone: phone || "",
      owner: req.user._id,
    });

    await OrganizationMember.create({
      organization: organization._id,
      user: req.user._id,
      role: "organization_admin",
      status: "active",
    });

    return res.status(201).json({
      success: true,
      message: "Organization created successfully",
      organization,
    });
  } catch (error) {
    console.error("=================================");
    console.error("CREATE ORGANIZATION ERROR:");
    console.error(error);
    console.error("=================================");

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyOrganizations = async (req, res) => {
  try {
    const memberships = await OrganizationMember.find({
      user: req.user._id,
      status: "active",
    })
      .populate("organization")
      .sort({ createdAt: -1 });

    const organizations = memberships
      .filter((membership) => membership.organization)
      .map((membership) => ({
        ...membership.organization.toObject(),
        memberRole: membership.role,
      }));

    return res.json({
      success: true,
      organizations,
    });
  } catch (error) {
    console.error("GET ORGANIZATIONS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getOrganizationById = async (req, res) => {
  try {
    const { organizationId } = req.params;

    // Validate MongoDB ObjectId
    if (
      !mongoose.Types.ObjectId.isValid(
        organizationId
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid organization ID",
      });
    }

    const membership =
      await OrganizationMember.findOne({
        organization: organizationId,
        user: req.user._id,
        status: "active",
      });

    if (!membership) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have access to this organization",
      });
    }

    const organization =
      await Organization.findById(
        organizationId
      );

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }

    return res.json({
      success: true,
      organization: {
        ...organization.toObject(),
        memberRole: membership.role,
      },
    });

  } catch (error) {
    console.error(
      "GET ORGANIZATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getOrganizationMembers = async (req, res) => {
  try {
    const { organizationId } = req.params;

    // Check whether the current user belongs to organization
    const currentUserMembership =
      await OrganizationMember.findOne({
        organization: organizationId,
        user: req.user._id,
        status: "active",
      });

    if (!currentUserMembership) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have access to this organization",
      });
    }

    const members =
      await OrganizationMember.find({
        organization: organizationId,
        status: "active",
      })
        .populate(
          "user",
          "name email profilePicture"
        )
        .sort({ createdAt: -1 });

    return res.json({
      success: true,
      members,
    });
  } catch (error) {
    console.error(
      "GET ORGANIZATION MEMBERS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const inviteMember = async (req, res) => {
  try {
    const { organizationId } = req.params;

    const {
      email,
      role,
    } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    /*
     Check current user's membership
    */

    const currentUserMembership =
      await OrganizationMember.findOne({
        organization: organizationId,
        user: req.user._id,
        status: "active",
      });

    if (!currentUserMembership) {
      return res.status(403).json({
        success: false,
        message:
          "You do not have access to this organization",
      });
    }

    /*
     Only organization admin
     can invite members for now
    */

    if (
      currentUserMembership.role !==
      "organization_admin"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Only organization admin can invite members",
      });
    }

    /*
     Find user using email
    */

    const User = require(
      "../models/User"
    );

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message:
          "No EventHub user found with this email",
      });
    }

    /*
     Check existing membership
    */

    const existingMembership =
      await OrganizationMember.findOne({
        organization: organizationId,
        user: user._id,
      });

    if (existingMembership) {
      if (
        existingMembership.status ===
        "active"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "User is already a member",
        });
      }

      if (
        existingMembership.status ===
        "pending"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invitation already sent",
        });
      }

      /*
       Re-invite rejected or removed user
      */

      existingMembership.status =
        "pending";

      existingMembership.role =
        role || "member";

      existingMembership.invitedBy =
        req.user._id;

      await existingMembership.save();

      return res.json({
        success: true,
        message:
          "Invitation sent successfully",
        invitation:
          existingMembership,
      });
    }

    /*
     Create invitation
    */

    const invitation =
      await OrganizationMember.create({
        organization: organizationId,
        user: user._id,
        role: role || "member",
        status: "pending",
        invitedBy: req.user._id,
      });

    return res.status(201).json({
      success: true,
      message:
        "Invitation sent successfully",
      invitation,
    });

  } catch (error) {
    console.error(
      "INVITE MEMBER ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyInvitations = async (
  req,
  res
) => {
  try {
    const invitations =
      await OrganizationMember.find({
        user: req.user._id,
        status: "pending",
      })
        .populate(
          "organization",
          "name description logo"
        )
        .populate(
          "invitedBy",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    return res.json({
      success: true,
      invitations,
    });

  } catch (error) {
    console.error(
      "GET INVITATIONS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const acceptInvitation = async (
  req,
  res
) => {
  try {
    const { invitationId } =
      req.params;

    const invitation =
      await OrganizationMember.findOne({
        _id: invitationId,
        user: req.user._id,
        status: "pending",
      });

    if (!invitation) {
      return res.status(404).json({
        success: false,
        message:
          "Invitation not found",
      });
    }

    invitation.status = "active";

    await invitation.save();

    return res.json({
      success: true,
      message:
        "Invitation accepted",
      });
  } catch (error) {
    console.error(
      "ACCEPT INVITATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const rejectInvitation = async (
  req,
  res
) => {
  try {
    const { invitationId } =
      req.params;

    const invitation =
      await OrganizationMember.findOne({
        _id: invitationId,
        user: req.user._id,
        status: "pending",
      });

    if (!invitation) {
      return res.status(404).json({
        success: false,
        message:
          "Invitation not found",
      });
    }

    invitation.status = "rejected";

    await invitation.save();

    return res.json({
      success: true,
      message:
        "Invitation rejected",
      });
  } catch (error) {
    console.error(
      "REJECT INVITATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrganization,
  getMyOrganizations,
  getOrganizationById,
  getOrganizationMembers,
  inviteMember,
  getMyInvitations,
  acceptInvitation,
  rejectInvitation,
};