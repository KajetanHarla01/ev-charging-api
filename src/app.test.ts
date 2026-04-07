import request from "supertest";
import app from "./app.js";

describe("EV Charging API", () => {

  // STATIONS
  test("should create a station", async () => {
    const res = await request(app)
      .post("/stations")
      .send({ name: "Station A", price: 0.5 });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Station A");
  });

  test("should get stations", async () => {
    const res = await request(app).get("/stations");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // USERS
  test("should create user", async () => {
    const res = await request(app)
      .post("/users")
      .send({ name: "John" });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("John");
  });

  // SESSIONS
  test("should start session", async () => {
    // create user
    await request(app)
      .post("/users")
      .send({ name: "Alice" });

    // create station
    await request(app)
      .post("/stations")
      .send({ name: "Station B", price: 1 });

    const res = await request(app)
      .post("/sessions/start")
      .send({ userId: 2, stationId: 2 });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  test("should not start session on busy station", async () => {
    const res = await request(app)
      .post("/sessions/start")
      .send({ userId: 1, stationId: 1 });

    expect(res.status).toBe(400);
  });

  test("should end session", async () => {
    const res = await request(app)
      .post("/sessions/1/end");

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("cost");
  });

  test("should get active sessions", async () => {
    const res = await request(app).get("/sessions/active");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

});