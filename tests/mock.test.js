const { notifyUser } = require("../src/notificationService");
const emailService = require("../src/emailService");


jest.mock("../src/emailService");// No real API calls mock the entire emailService module

describe("Mock Tests — notificationService.js", () => {

  beforeEach(() => {
    jest.clearAllMocks();// clear before each test the test before it
  });

  test("check that sendEmail is called correctly with correct args", async () => {
    emailService.sendEmail.mockResolvedValue({ success: true, messageId: "abc" });// when sendEmail is called return true
    await notifyUser({ email: "mariam@gmail.com" }, "My name is Mariam");//call notifyUser which calls sendEmail
    expect(emailService.sendEmail).toHaveBeenCalledWith("mariam@gmail.com", "Notification", "My name is Mariam");// interaction test [make sure that email is ent correctly]
  });

  test("returns sent:true on success", async () => {
    emailService.sendEmail.mockResolvedValue({ success: true });
    const result = await notifyUser({ email: "mariam@gmail.com" }, "Welcome!!");
    expect(result.sent).toBe(true);
    expect(result.recipient).toBe("mariam@gmail.com");
  });

  test("sendEmail is called exactly once", async () => {
    emailService.sendEmail.mockResolvedValue({ success: true });
    await notifyUser({ email: "mariam@gmail.com" }, "Welcome!!");
    expect(emailService.sendEmail).toHaveBeenCalledTimes(1);
  });

  test("throws if user has no email", async () => {
    await expect(notifyUser({}, "message")).rejects.toThrow("User must have an email");
    expect(emailService.sendEmail).not.toHaveBeenCalled();
  });

  test("jest.fn() manual mock example", () => {
    const mockFn = jest.fn().mockReturnValue(68);
    expect(mockFn()).toBe(68);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

});
