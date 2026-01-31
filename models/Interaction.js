const mongoose = require("mongoose");

const interactionSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recruiter",
      required: true
    },

    type: {
      type: String,
      enum: ["Call", "Email", "Meeting"],
      required: true
    },

    purpose: {
      type: String,
      required: true
    },

    // Raw notes entered by TnP cell
    rawNotes: {
      type: String,
      required: true
    },

    // AI-generated summary
    summary: {
      type: String
    },

    outcome: {
      type: String,
      enum: ["Interested", "Follow-up Required", "Confirmed", "Not Interested"],
      default: "Follow-up Required"
    },

    interactionDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Interaction", interactionSchema);
