const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema(
  {
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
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
        "leader",
        "co_leader",
        "member",
        "volunteer",
      ],
      default: "member",
    },

    status: {
      type: String,
      enum: ["active", "invited", "removed"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

teamMemberSchema.index(
  {
    team: 1,
    user: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "TeamMember",
  teamMemberSchema
);