// Uses emailService — good for integration + mock tests
const { sendEmail } = require("./emailService");

async function notifyUser(user, message) {
  if (!user.email) throw new Error("User must have an email");
  const result = await sendEmail(user.email, "Notification", message);
  return { sent: result.success, recipient: user.email };
}

module.exports = { notifyUser };
