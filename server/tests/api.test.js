const assert = require("assert");
const mongoose = require("mongoose");

const BASE_URL = process.env.API_URL || "http://localhost:5000/api";

async function runTests() {
  console.log(`Running JobTrackr API smoke tests against ${BASE_URL}...`);

  // 1. Health check
  const healthRes = await fetch(`${BASE_URL}/health`);
  assert.strictEqual(healthRes.status, 200, "Health endpoint should return 200");
  const health = await healthRes.json();
  assert.strictEqual(health.status, "ok", "Health status should be ok");

  // 2. Invalid ID check
  const badIdRes = await fetch(`${BASE_URL}/applications/invalid-id-123`);
  assert.strictEqual(badIdRes.status, 400, "Invalid ObjectId should return 400");

  // 3. Validation check (invalid URL & missing role)
  const badCreateRes = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ company: "Acme", jobUrl: "not-a-url" }),
  });
  assert.strictEqual(badCreateRes.status, 400, "Invalid payload should return 400");

  // 4. Create application
  const createRes = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      company: "Smoke Test Corp",
      role: "Software Engineer Intern",
      status: "Applied",
      workMode: "Remote",
      location: "Pune",
      compensation: "20k/mo",
      jobUrl: "https://example.com/jobs/1",
      tags: ["mern", "test"],
      notes: "Created by automated smoke test",
    }),
  });
  assert.strictEqual(createRes.status, 201, "Create should return 201");
  const created = await createRes.json();
  const appId = created.data._id;
  assert.ok(appId, "Created record should have an _id");

  // 5. Fetch stats
  const statsRes = await fetch(`${BASE_URL}/applications/stats`);
  assert.strictEqual(statsRes.status, 200, "Stats should return 200");
  const stats = await statsRes.json();
  assert.ok(stats.data.total >= 1, "Total count should be >= 1");

  // 6. Update status to Interview
  const updateRes = await fetch(`${BASE_URL}/applications/${appId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Interview" }),
  });
  assert.strictEqual(updateRes.status, 200, "Update should return 200");
  const updated = await updateRes.json();
  assert.strictEqual(updated.data.status, "Interview", "Status should be Interview");

  // 7. Filter by status
  //    Create two applications with different statuses, then verify only the
  //    matching one is returned when filtering by status=Interview.
  const interviewCreateRes = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      company: "Interview Filter Corp",
      role: "Backend Engineer",
      status: "Interview",
    }),
  });
  assert.strictEqual(interviewCreateRes.status, 201, "Create should return 201");
  const interviewApp = await interviewCreateRes.json();
  const interviewAppId = interviewApp.data._id;
  assert.ok(interviewAppId, "Interview record should have an _id");

  const otherCreateRes = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      company: "Other Filter Corp",
      role: "Frontend Engineer",
      status: "Applied",
    }),
  });
  assert.strictEqual(otherCreateRes.status, 201, "Create should return 201");
  const otherApp = await otherCreateRes.json();
  const otherAppId = otherApp.data._id;
  assert.ok(otherAppId, "Other record should have an _id");

  const filteredRes = await fetch(`${BASE_URL}/applications?status=Interview`);
  assert.strictEqual(filteredRes.status, 200, "Filter request should return 200");
  const filtered = await filteredRes.json();
  assert.ok(Array.isArray(filtered.data), "Filtered response should contain an array");
  assert.ok(
    filtered.data.every((app) => app.status === "Interview"),
    "All filtered results should have status Interview"
  );
  assert.ok(
    filtered.data.some((app) => app._id === interviewAppId),
    "Filtered results should include the Interview record created by this test"
  );
  assert.ok(
    !filtered.data.some((app) => app._id === otherAppId),
    "Filtered results should not include the Applied record created by this test"
  );

  // 8. Nonexistent valid ObjectId returns 404
  const nonexistentId = new mongoose.Types.ObjectId();
  const notFoundRes = await fetch(`${BASE_URL}/applications/${nonexistentId}`);
  assert.strictEqual(notFoundRes.status, 404, "Nonexistent valid ObjectId should return 404");
  const notFound = await notFoundRes.json();
  assert.strictEqual(
    notFound.message,
    "Application not found.",
    "404 response should have the expected message"
  );

  // 9. Delete test records
  const deleteInterviewRes = await fetch(
    `${BASE_URL}/applications/${interviewAppId}`,
    { method: "DELETE" }
  );
  assert.strictEqual(deleteInterviewRes.status, 200, "Delete interview record should return 200");

  const deleteOtherRes = await fetch(`${BASE_URL}/applications/${otherAppId}`, {
    method: "DELETE",
  });
  assert.strictEqual(deleteOtherRes.status, 200, "Delete other record should return 200");

  console.log("All JobTrackr API smoke tests passed!");
}

runTests().catch((err) => {
  console.error("Test failed:", err.message);
  process.exit(1);
});
