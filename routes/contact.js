const express = require('express');
const { rateLimit } = require('express-rate-limit');

const ContactMessage = require('../models/ContactMessage');
const {
  isContactEmailConfigured,
  sendContactNotification,
} = require('../services/contactMailer');
const validateContactPayload = require('../utils/contactValidation');

const router = express.Router();

const contactRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      error: 'Too many messages. Please wait before trying again.',
    });
  },
});

async function updateNotificationStatus(contactMessage, status) {
  contactMessage.notificationStatus = status;

  try {
    await contactMessage.save();
  } catch (error) {
    console.error(
      'Could not update contact notification status:',
      error.name || 'Error',
    );
  }
}

router.post('/api/contact', contactRateLimit, async (req, res, next) => {
  if (!req.is('application/json')) {
    return res.status(415).json({
      error: 'Contact submissions must use a JSON request body.',
    });
  }

  const validation = validateContactPayload(req.body);

  if (validation.spam) {
    return res.status(400).json({ error: 'Invalid form submission.' });
  }

  if (!validation.valid) {
    return res.status(400).json({
      error: 'Please check the form fields and try again.',
      fields: validation.errors,
    });
  }

  try {
    const contactMessage = await ContactMessage.create(validation.values);

    if (!isContactEmailConfigured()) {
      await updateNotificationStatus(contactMessage, 'not_configured');
      return res.status(202).json({
        saved: true,
        notificationSent: false,
        message:
          'Your message was saved, but email notifications are not configured yet.',
      });
    }

    try {
      await sendContactNotification(validation.values);
    } catch (error) {
      console.error(
        'Contact email notification failed:',
        error.name || 'Error',
      );
      await updateNotificationStatus(contactMessage, 'failed');

      return res.status(202).json({
        saved: true,
        notificationSent: false,
        message:
          'Your message was saved, but the email notification could not be sent. Please do not submit it again.',
      });
    }

    await updateNotificationStatus(contactMessage, 'sent');

    return res.status(201).json({
      saved: true,
      notificationSent: true,
      message: 'Your message was sent successfully.',
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
