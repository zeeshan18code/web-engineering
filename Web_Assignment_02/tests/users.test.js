
import { jest } from "@jest/globals";
import request from "supertest";

import app from "../src/app.js";
import AppDataSource from "../src/config/data-source.js";
import User from "../src/entities/User.js";

const testEmail = "jest_test_user@example.com";

beforeAll(async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
});

afterEach(async () => {
  // Delete test user after each test
  await AppDataSource.getRepository(User).delete({
    email: testEmail,
  });
});

afterAll(async () => {
  // Close database connection
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
});

describe("POST /users Integration Test", () => {
  test("should create a user and save it in PostgreSQL", async () => {
    const response = await request(app)
      .post("/users")
      .send({
        name: "Jest Test User",
        email: testEmail,
        password: "test123",
      });

    // Check API response
    expect(response.status).toBe(201);
    console.log("POST response:", response.body);

    // Verify user in actual PostgreSQL database
    const savedUser = await AppDataSource
      .getRepository(User)
      .findOneBy({ email: testEmail });

    expect(savedUser).not.toBeNull();
    expect(savedUser.name).toBe("Jest Test User");
    expect(savedUser.email).toBe(testEmail);
  });

  test("should return 409 if user already exists", async () => {
    const userRepository = AppDataSource.getRepository(User);

    await userRepository.save({
      name: "Existing Test User",
      email: testEmail,
      password: "test123",
    });

    const response = await request(app)
      .post("/users")
      .send({
        name: "Existing Test User",
        email: testEmail,
        password: "test123",
      });

    expect(response.status).toBe(409);
    console.log("Duplicate response:", response.body);
  });
});
