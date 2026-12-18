const assert = require("assert");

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

  // 7. Delete test record
  const deleteRes = await fetch(`${BASE_URL}/applications/${appId}`, {
    method: "DELETE",
  });
  assert.strictEqual(deleteRes.status, 200, "Delete should return 200");

  console.log("All JobTrackr API smoke tests passed!");
}

runTests().catch((err) => {
  console.error("Test failed:", err.message);
  process.exit(1);
});
