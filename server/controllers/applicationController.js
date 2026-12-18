const Application = require("../models/Application");

const normalizeTags = (tags) => {
  if (!Array.isArray(tags)) return [];
  return [...new Set(tags.map((t) => t.trim().toLowerCase()).filter(Boolean))].slice(0, 8);
};

const getApplications = async (req, res, next) => {
  try {
    const { search, status, workMode, sort = "newest" } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (workMode && workMode !== "All") {
      filter.workMode = workMode;
    }

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { company: regex },
        { role: regex },
        { location: regex },
        { notes: regex },
        { tags: regex },
      ];
    }

    let sortOption = { appliedDate: -1, createdAt: -1 };
    if (sort === "oldest") {
      sortOption = { appliedDate: 1, createdAt: 1 };
    } else if (sort === "followUp") {
      sortOption = { nextFollowUpDate: 1, appliedDate: -1 };
    } else if (sort === "company") {
      sortOption = { company: 1, role: 1 };
    }

    const applications = await Application.find(filter).sort(sortOption).lean();

    res.json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

const getApplicationStats = async (req, res, next) => {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const sevenDaysLater = new Date(startOfToday);
    sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);

    const [grouped, upcomingFollowUps] = await Promise.all([
      Application.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      Application.countDocuments({
        nextFollowUpDate: { $gte: startOfToday, $lte: sevenDaysLater },
        status: { $nin: ["Offer", "Rejected"] },
      }),
    ]);

    const counts = {
      Applied: 0,
      OA: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    let total = 0;
    for (const row of grouped) {
      if (counts[row._id] !== undefined) {
        counts[row._id] = row.count;
      }
      total += row.count;
    }

    res.json({
      success: true,
      data: {
        total,
        applied: counts.Applied,
        oa: counts.OA,
        interview: counts.Interview,
        offer: counts.Offer,
        rejected: counts.Rejected,
        upcomingFollowUps,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id).lean();
    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.json({
      success: true,
      data: application,
    });
  } catch (error) {
    return next(error);
  }
};

const createApplication = async (req, res, next) => {
  try {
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

    const application = await Application.create({
      company: company.trim(),
      role: role.trim(),
      status: status || "Applied",
      workMode: workMode || "On-site",
      location: location ? location.trim() : "",
      compensation: compensation ? compensation.trim() : "",
      jobUrl: jobUrl ? jobUrl.trim() : "",
      appliedDate: appliedDate ? new Date(appliedDate) : new Date(),
      nextFollowUpDate: nextFollowUpDate ? new Date(nextFollowUpDate) : null,
      tags: normalizeTags(tags),
      notes: notes ? notes.trim() : "",
    });

    res.status(201).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const updates = {};
    const stringFields = ["company", "role", "location", "compensation", "jobUrl", "notes"];

    for (const field of stringFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field].trim();
      }
    }

    if (req.body.status !== undefined) updates.status = req.body.status;
    if (req.body.workMode !== undefined) updates.workMode = req.body.workMode;
    if (req.body.tags !== undefined) updates.tags = normalizeTags(req.body.tags);
    if (req.body.appliedDate !== undefined) {
      updates.appliedDate = req.body.appliedDate ? new Date(req.body.appliedDate) : new Date();
    }
    if (req.body.nextFollowUpDate !== undefined) {
      updates.nextFollowUpDate = req.body.nextFollowUpDate
        ? new Date(req.body.nextFollowUpDate)
        : null;
    }

    const application = await Application.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.json({
      success: true,
      data: application,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.json({
      success: true,
      message: "Application deleted successfully.",
      data: { id: application._id },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
