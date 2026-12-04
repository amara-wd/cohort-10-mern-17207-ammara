
import "./setup";
import { expect } from "chai";
import request from "supertest";
import { describe, it } from "mocha";
import app from "../src/app";

describe("Authentication API Tests", () => {
  const testUser = {
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  };

  describe("POST /api/auth/register", () => {
    it("should register a new user successfully", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send(testUser);

      expect(response.status).to.equal(201);
      expect(response.body).to.have.property("token");
      expect(response.body).to.have.property("message");
    });

    it("should prevent registering with an existing email", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send(testUser);

  expect(response.status).to.equal(409);
  expect(response.body).to.have.property("message");
});
  });

  describe("POST /api/auth/login", () => {
    it("should log in an existing user successfully", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: testUser.email,
          password: testUser.password,
        });

      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("token");
    });

    it("should reject an incorrect password", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: testUser.email,
          password: "wrongpassword",
        });

      expect(response.status).to.equal(401);
    });
  });
});