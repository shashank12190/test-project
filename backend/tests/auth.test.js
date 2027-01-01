// supertest: server chalaye bina nakli HTTP request bhejta hai
import request from "supertest";
// hamara Express app (listen aur asli DB iske bahar hain)
import app from "../app.js";

// sahi data wala nakli user
const newUser = {
  userName: "Test User",
  email: "test@example.com",
  password: "password123",
  contactNumber: "9876543210",
};

// helper: register request baar baar na likhni pade
const register = (data) =>
  request(app).post("/api/auth/register").send(data);

// describe: ek API ke saare tests ka group
describe("POST /api/auth/register", () => {
  // koi field nahi bheji
  test("empty body returns 400", async () => {
    const res = await register({});

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("All fields are required");
  });

  // ...newUser: baaki data sahi, sirf email galat
  test("invalid email returns 400", async () => {
    const res = await register({ ...newUser, email: "wrong-email" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Please enter a valid email address");
  });

  // 10 digit se chhota number
  test("invalid contact number returns 400", async () => {
    const res = await register({ ...newUser, contactNumber: "12345" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Contact number must be 10 to 15 digits");
  });

  // 7 character ka password, limit se ek kam
  test("password shorter than 8 returns 400", async () => {
    const res = await register({ ...newUser, password: "1234567" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Password must be at least 8 characters long",
    );
  });

  // 201, token cookie mile aur response mein password na ho
  test("valid new user returns 201 and sets cookie", async () => {
    const res = await register(newUser);

    expect(res.status).toBe(201);
    expect(res.headers["set-cookie"][0]).toMatch(/^token=/);
    expect(res.body.password).toBeUndefined();
  });

  // duplicate email
  test("same email again returns 409", async () => {
    // setup.js har test ke baad data saaf karta hai, isliye pehle register
    await register(newUser);
    const res = await register(newUser);

    expect(res.status).toBe(409);
    expect(res.body.error).toBe("Email is already registered");
  });
});

// helper: login request
const login = (data) => request(app).post("/api/auth/login").send(data);

// login API ke tests
describe("POST /api/auth/login", () => {
  // har login test se pehle user banana padta hai (setup.js data saaf karta hai)
  beforeEach(async () => {
    await register(newUser);
  });

  // sahi email aur password: 200, cookie aur user ka data
  test("valid credentials return 200 and set cookie", async () => {
    const res = await login({
      email: newUser.email,
      password: newUser.password,
    });

    expect(res.status).toBe(200);
    expect(res.headers["set-cookie"][0]).toMatch(/^token=/);
    expect(res.body.user.email).toBe(newUser.email);
    expect(res.body.user.password).toBeUndefined();
  });

  // email sahi, password galat
  test("wrong password returns 401", async () => {
    const res = await login({
      email: newUser.email,
      password: "wrongpassword",
    });

    expect(res.status).toBe(401);
    expect(res.body.error).toBe("Invalid email or password");
  });

  // email database mein hai hi nahi; message wahi hona chahiye
  test("unknown email returns 401", async () => {
    const res = await login({
      email: "nobody@example.com",
      password: newUser.password,
    });

    expect(res.status).toBe(401);
    expect(res.body.error).toBe("Invalid email or password");
  });

  // email diya, password nahi
  test("missing password returns 400", async () => {
    const res = await login({ email: newUser.email });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Email and password are required");
  });

  // email aur password dono nahi bheje
  test("empty body returns 400", async () => {
    const res = await request(app).post("/api/auth/login").send({});

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Email and password are required");
  });
});

// logout API ke tests
describe("POST /api/auth/logout", () => {
  // logout 200 de aur token cookie khaali kare
  test("returns 200 and clears cookie", async () => {
    const res = await request(app).post("/api/auth/logout");

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Logout successful");
    expect(res.headers["set-cookie"][0]).toMatch(/^token=;/);
  });

  // logout ke baad me API nahi chalni chahiye
  test("me returns 401 after logout", async () => {
    const agent = request.agent(app);
    await agent.post("/api/auth/register").send(newUser);
    await agent.post("/api/auth/logout");

    const res = await agent.get("/api/auth/me");

    expect(res.status).toBe(401);
  });
});

// protected API ke tests
describe("GET /api/auth/me", () => {
  // agent cookie yaad rakhta hai, browser jaisa
  test("with cookie returns 200 and user", async () => {
    const agent = request.agent(app);
    await agent.post("/api/auth/register").send(newUser);

    const res = await agent.get("/api/auth/me");

    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe(newUser.email);
    expect(res.body.user.password).toBeUndefined();
  });

  // login hi nahi kiya
  test("without cookie returns 401", async () => {
    const res = await request(app).get("/api/auth/me");

    expect(res.status).toBe(401);
    expect(res.body.error).toBe("Not authorized");
  });

  // nakli token
  test("invalid token returns 401", async () => {
    const res = await request(app)
      .get("/api/auth/me")
      .set("Cookie", "token=abc123");

    expect(res.status).toBe(401);
    expect(res.body.error).toBe("Not authorized");
  });
});
