const express = require("express");
const {
  getApplications,
  getApplicationStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");
const {
  validateObjectId,
  validateApplicationPayload,
} = require("../middleware/validateApplication");

const router = express.Router();

router.get("/stats", getApplicationStats);
router
  .route("/")
  .get(getApplications)
  .post(validateApplicationPayload(false), createApplication);
router
  .route("/:id")
  .get(validateObjectId, getApplicationById)
  .put(validateObjectId, validateApplicationPayload(true), updateApplication)
  .delete(validateObjectId, deleteApplication);

module.exports = router;
