const mongoose = require("mongoose");
const { STATUSES, WORK_MODES } = require("../models/Application");

const isValidUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid application ID format.",
    });
  }
  return next();
};

const validateApplicationPayload = (isUpdate = false) => (req, res, next) => {
  const errors = [];
  const {
    company,
    role,
    status,
    workMode,
    location,
    compensation,
    jobUrl,
    appliedDate,
    nextFollowUpDate,
    tags,
    notes,
  } = req.body;

  if (!isUpdate || company !== undefined) {
    if (typeof company !== "string" || company.trim().length < 2) {
      errors.push("Company name is required and must be at least 2 characters.");
    } else if (company.trim().length > 80) {
      errors.push("Company name cannot exceed 80 characters.");
    }
  }

  if (!isUpdate || role !== undefined) {
    if (typeof role !== "string" || role.trim().length < 2) {
      errors.push("Role title is required and must be at least 2 characters.");
    } else if (role.trim().length > 100) {
      errors.push("Role title cannot exceed 100 characters.");
    }
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    errors.push(`Status must be one of: ${STATUSES.join(", ")}.`);
  }

  if (workMode !== undefined && !WORK_MODES.includes(workMode)) {
    errors.push(`Work mode must be one of: ${WORK_MODES.join(", ")}.`);
  }

  if (location !== undefined && (typeof location !== "string" || location.length > 80)) {
    errors.push("Location must be a string up to 80 characters.");
  }

  if (
    compensation !== undefined &&
    (typeof compensation !== "string" || compensation.length > 40)
  ) {
    errors.push("Compensation must be a string up to 40 characters.");
  }

  if (jobUrl !== undefined && jobUrl !== "") {
    if (typeof jobUrl !== "string" || !isValidUrl(jobUrl.trim())) {
      errors.push("Job URL must start with http:// or https://.");
    }
  }

  if (appliedDate !== undefined && appliedDate !== null && appliedDate !== "") {
    if (Number.isNaN(new Date(appliedDate).getTime())) {
      errors.push("Applied date must be a valid date.");
    }
  }

  if (
    nextFollowUpDate !== undefined &&
    nextFollowUpDate !== null &&
    nextFollowUpDate !== ""
  ) {
    if (Number.isNaN(new Date(nextFollowUpDate).getTime())) {
      errors.push("Next follow-up date must be a valid date.");
    }
  }

  if (tags !== undefined) {
    if (!Array.isArray(tags) || tags.some((t) => typeof t !== "string")) {
      errors.push("Tags must be an array of strings.");
    }
  }

  if (notes !== undefined && (typeof notes !== "string" || notes.length > 2000)) {
    errors.push("Notes must be a string up to 2000 characters.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  return next();
};

module.exports = {
  validateObjectId,
  validateApplicationPayload,
};
