const mongoose = require("mongoose");

const organizationMemberSchema =
  new mongoose.Schema(
    {
      organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true,
      },

      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      role: {
        type: String,
        enum: [
          "organization_admin",
          "event_leader",
          "team_lead",
          "member",
          "volunteer",
        ],
        default: "member",
      },

      status: {
        type: String,
        enum: [
          "pending",
          "active",
          "rejected",
          "removed",
        ],
        default: "pending",
      },

      invitedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },
    },
    {
      timestamps: true,
    }
  );

/*
 Prevent duplicate membership
 for the same user and organization
*/

organizationMemberSchema.index(
  {
    organization: 1,
    user: 1,
  },
  {
    unique: true,
  }
);

const OrganizationMember =
  mongoose.model(
    "OrganizationMember",
    organizationMemberSchema
  );

module.exports = OrganizationMember;