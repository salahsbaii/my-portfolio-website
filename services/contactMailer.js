const { Resend } = require('resend');

const config = require('../config');

function isContactEmailConfigured() {
  return Boolean(
    config.email.resendApiKey &&
      config.email.from &&
      config.email.to,
  );
}

async function sendContactNotification({ name, email, subject, message }) {
  if (!isContactEmailConfigured()) {
    throw new Error('Contact email is not configured.');
  }

  const resend = new Resend(config.email.resendApiKey);
  const { error } = await resend.emails.send({
    from: config.email.from,
    to: config.email.to,
    replyTo: email,
    subject: `Portfolio contact: ${subject}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      '',
      message,
    ].join('\n'),
  });

  if (error) {
    throw new Error('Resend could not send the contact notification.');
  }
}

module.exports = {
  isContactEmailConfigured,
  sendContactNotification,
};
