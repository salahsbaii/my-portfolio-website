const test = require('node:test');
const assert = require('node:assert/strict');

const validateContactPayload = require('../utils/contactValidation');

const validPayload = {
  name: 'Salah Sbai',
  email: 'Salah@example.com',
  subject: 'Portfolio question',
  message: 'Hello, I would like to get in touch.',
};

test('accepts valid contact data and normalizes email', () => {
  const result = validateContactPayload(validPayload);

  assert.equal(result.valid, true);
  assert.equal(result.spam, false);
  assert.equal(result.values.email, 'salah@example.com');
});

test('rejects invalid email and missing required fields', () => {
  const result = validateContactPayload({
    ...validPayload,
    email: 'not-an-email',
    subject: '',
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.email, /valid email/i);
  assert.ok(result.errors.subject);
});

test('rejects oversized fields and honeypot submissions', () => {
  const oversized = validateContactPayload({
    ...validPayload,
    message: 'x'.repeat(3001),
  });
  const honeypot = validateContactPayload({
    ...validPayload,
    website: 'filled by bot',
  });

  assert.equal(oversized.valid, false);
  assert.ok(oversized.errors.message);
  assert.equal(honeypot.spam, true);
  assert.equal(honeypot.valid, false);
});
