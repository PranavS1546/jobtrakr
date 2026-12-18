require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Application = require("../models/Application");

const daysFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

const sampleApplications = [
  {
    company: "Frigga Cloud Labs",
    role: "Software Developer Intern",
    status: "OA",
    workMode: "Remote",
    location: "India",
    compensation: "Internship Stipend",
    jobUrl: "https://frigga.cloud",
    appliedDate: daysFromNow(-2),
    nextFollowUpDate: daysFromNow(3),
    tags: ["mern", "internship", "assessment"],
    notes: "72-hour MERN technical assessment received. Submit public GitHub repo with README.",
  },
  {
    company: "Infosys",
    role: "Systems Engineer",
    status: "Interview",
    workMode: "Hybrid",
    location: "Pune",
    compensation: "3.6 - 5 LPA",
    jobUrl: "",
    appliedDate: daysFromNow(-10),
    nextFollowUpDate: daysFromNow(2),
    tags: ["campus", "full-time", "java"],
    notes: "Cleared online aptitude & coding round. Revise OOP, DBMS joins, and final-year project.",
  },
  {
    company: "Persistent Systems",
    role: "Associate Software Engineer",
    status: "Applied",
    workMode: "On-site",
    location: "Pune",
    compensation: "4.7 - 6 LPA",
    jobUrl: "",
    appliedDate: daysFromNow(-4),
    nextFollowUpDate: null,
    tags: ["campus", "backend"],
    notes: "Applied via college TPO portal. Waiting for shortlist mail.",
  },
  {
    company: "Atlassian",
    role: "Frontend Engineer Intern",
    status: "Rejected",
    workMode: "Hybrid",
    location: "Bengaluru",
    compensation: "",
    jobUrl: "",
    appliedDate: daysFromNow(-21),
    nextFollowUpDate: null,
    tags: ["react", "internship"],
    notes: "Good DSA practice from the online test. Focus on graph problems next time.",
  },
  {
    company: "Razorpay",
    role: "Backend Developer Intern",
    status: "Offer",
    workMode: "Hybrid",
    location: "Bengaluru",
    compensation: "40k/mo",
    jobUrl: "",
    appliedDate: daysFromNow(-30),
    nextFollowUpDate: daysFromNow(5),
    tags: ["nodejs", "mongodb", "offer"],
    notes: "Offer letter received. Review joining timeline and internship conversion terms.",
  },
];

const runSeed = async () => {
  try {
    await connectDB();
    await Application.deleteMany({});
    const created = await Application.insertMany(sampleApplications);
    console.log(`Seeded ${created.length} sample applications.`);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

runSeed();
