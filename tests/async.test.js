const { fetchUserData } = require("../src/asyncFetcher");

describe("Async Tests — asyncFetcher.js", () => {

  test("fetches user data by ID (async/await)", async () => {
    const user = await fetchUserData(42);
    expect(user).toMatchObject({ id: 42, name: "Jane Doe" });
  });

  test("returns a Promise", () => {
    const result = fetchUserData(1);
    expect(result).toBeInstanceOf(Promise);
  });

  test("throws if no userId", async () => {
    await expect(fetchUserData()).rejects.toThrow("userId is required");
  });

  test("resolves with correct email", async () => {
    const { email } = await fetchUserData(5);
    expect(email).toMatch(/@/);
  });

});
