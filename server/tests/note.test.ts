import "./setup";
import { expect } from "chai";
import request from "supertest";
import { describe, it, before } from "mocha";
import app from "../src/app";

describe("Notes API Tests", () => {
  let token: string;
  let noteId: string;

  before(async () => {
    // Register a test user and obtain authentication token
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Notes Test User",
        email: "notes@example.com",
        password: "password123",
      });

    token = response.body.token;
  });

  describe("POST /api/notes", () => {
    it("should create a note for the authenticated user", async () => {
      const response = await request(app)
        .post("/api/notes")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "My First Test Note",
          content: "<p>This is my test note.</p>",
        });

      expect(response.status).to.equal(201);
      expect(response.body).to.have.property("_id");
      expect(response.body.title).to.equal("My First Test Note");

      noteId = response.body._id;
    });

    it("should reject creating a note without authentication", async () => {
      const response = await request(app)
        .post("/api/notes")
        .send({
          title: "Unauthorized Note",
          content: "This should not be saved.",
        });

      expect(response.status).to.equal(401);
    });
  });

  describe("GET /api/notes", () => {
    it("should retrieve the authenticated user's notes", async () => {
      const response = await request(app)
        .get("/api/notes")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).to.equal(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  describe("PUT /api/notes/:id", () => {
    it("should update an existing note", async () => {
      const response = await request(app)
        .put(`/api/notes/${noteId}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Updated Test Note",
          content: "<p>Updated note content.</p>",
        });

      expect(response.status).to.equal(200);
      expect(response.body.title).to.equal("Updated Test Note");
    });
  });

  describe("DELETE /api/notes/:id", () => {
    it("should delete an existing note", async () => {
      const response = await request(app)
        .delete(`/api/notes/${noteId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).to.equal(200);
      expect(response.body.message).to.equal("Note deleted successfully");
    });
  });
});