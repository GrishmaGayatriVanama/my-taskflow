const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const { app, resetTasks } = require("./app");

test.beforeEach(() => {
  resetTasks();
});

test("GET /api/health returns a healthy response", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "success");
});

test("POST /api/tasks creates a task and GET lists it", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Learn Jenkins" });

  assert.equal(created.status, 201);
  assert.equal(created.body.title, "Learn Jenkins");
  assert.equal(created.body.completed, false);

  const list = await request(app).get("/api/tasks");
  assert.equal(list.status, 200);
  assert.equal(list.body.length, 1);
});

test("POST /api/tasks rejects an empty title", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({ title: "   " });

  assert.equal(response.status, 400);
});

test("PATCH /api/tasks/:id marks a task completed", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Write tests" });

  const updated = await request(app)
    .patch(`/api/tasks/${created.body.id}`)
    .send({ completed: true });

  assert.equal(updated.status, 200);
  assert.equal(updated.body.completed, true);
});

test("DELETE /api/tasks/:id removes a task", async () => {
  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Remove me" });

  const deleted = await request(app).delete(`/api/tasks/${created.body.id}`);
  const list = await request(app).get("/api/tasks");

  assert.equal(deleted.status, 204);
  assert.equal(list.body.length, 0);
});
