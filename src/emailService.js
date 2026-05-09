// Module to be mocked
async function sendEmail(to, subject, body) {
  // In real life: calls an email API
  console.log(`Sending email to ${to}`);
  return { success: true, messageId: "msg_123" };
}

module.exports = { sendEmail };
