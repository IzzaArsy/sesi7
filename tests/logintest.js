const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

let token;

describe("Test API Belajar Bareng", function () {
  this.timeout(60000);

  it("login with valid credentials should return a token", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({
          username: "belajarbareng",
          password: "belajarbareng",
        }),
      }
    );

    expect(response.status).to.equal(200);

    const data = await response.json();
    expect(data.message).to.eql("Login successful");

    token = data.token; 
  });

  it("get user with valid token should return user data", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`, 
        },
      }
    );

    expect(response.status).to.equal(200);

    const data = await response.json();
    expect(data).to.be.an("object");
  });

  it("add user positive with valid token should return success message", async function () {
  const response = await fetch(
    "https://belajar-bareng.onrender.com/api/add-user",
    {
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      method: "POST",
      body: JSON.stringify({
        username: "asa",
        age: "25",
      }),
    }
  );

  const data = await response.json();
  console.log(response.status, data);

  // Assert 1: status code
  expect(response.status).to.equal(201);

  // Assert 2: response body
  expect(data.message).to.include("User successfully added");
  expect(data.username).to.equal("asa");
});

  it("add user negative", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: JSON.stringify({}),
      }
    );

    expect(response.status).to.be.within(400, 499);

    const data = await response.json();
    expect(data).to.have.property("error");
    expect(data.error).to.equal("Missing username or age");;
  });
});