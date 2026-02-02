const request = require("supertest");
const app = require("../index");

describe("TODO API", () => {
  it("GET /api/todos should return all tasks", async () => {
    const res = await request(app).get("/api/todos");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(3);
  });

  it("GET /api/todos/:id should return the correct task", async () => {
    const res = await request(app).get("/api/todos/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.task).toBe("Learn Node.js");
  });

  it("GET /api/todos/:id with invalid id should return 404", async () => {
    const res = await request(app).get("/api/todos/999");
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe("Task not found");
  });

  it("POST /api/todos should create a new task", async () => {
    const res = await request(app)
      .post("/api/todos")
      .send({ task: "New test task", done: false });
    expect(res.statusCode).toBe(201);
    expect(res.body.task).toBe("New test task");
  });

  it("DELETE /api/todos/:id should remove the task", async () => {
    const res = await request(app).delete("/api/todos/1");
    expect(res.statusCode).toBe(204);
  });
});
