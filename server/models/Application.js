const mongoose = require("mongoose");

const STATUSES = ["Applied", "OA", "Interview", "Offer", "Rejected"];
const WORK_MODES = ["Remote", "Hybrid", "On-site"];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"],
      maxlength: [80, "Company name cannot exceed 80 characters"],
    },
    role: {
      type: String,
      required: [true, "Role title is required"],
      trim: true,
      minlength: [2, "Role title must be at least 2 characters"],
      maxlength: [100, "Role title cannot exceed 100 characters"],
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: `Status must be one of: ${STATUSES.join(", ")}`,
      },
      default: "Applied",
      index: true,
    },
    workMode: {
      type: String,
      enum: {
        values: WORK_MODES,
        message: `Work mode must be one of: ${WORK_MODES.join(", ")}`,
      },
      default: "On-site",
      index: true,
    },
    location: {
      type: String,
      trim: true,
      maxlength: [80, "Location cannot exceed 80 characters"],
      default: "",
    },
    compensation: {
      type: String,
      trim: true,
      maxlength: [40, "Compensation cannot exceed 40 characters"],
      default: "",
    },
    jobUrl: {
      type: String,
      trim: true,
      maxlength: [500, "Job URL cannot exceed 500 characters"],
      default: "",
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    nextFollowUpDate: {
      type: Date,
      default: null,
    },
    tags: {
      type: [String],
      default: [],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, "Notes cannot exceed 2000 characters"],
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index({ company: "text", role: "text", location: "text", notes: "text" });

module.exports = mongoose.model("Application", applicationSchema);
module.exports.STATUSES = STATUSES;
module.exports.WORK_MODES = WORK_MODES;
