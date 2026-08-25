const mongoose = require("mongoose");

const organizationMemberSchema = new mongoose.Schema(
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
        "president",
        "vice_president",
        "event_leader",
        "technical_lead",
        "marketing_lead",
        "finance_lead",
        "volunteer_coordinator",
        "member",
      ],
      default: "member",
    },

    status: {
      type: String,
      enum: ["active", "invited", "removed"],
      default: "active",
    },

    joinedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

organizationMemberSchema.index(
  {
    organization: 1,
    user: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "OrganizationMember",
  organizationMemberSchema
);