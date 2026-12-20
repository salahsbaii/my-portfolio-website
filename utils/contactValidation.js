const fieldRules = {
  name: { label: 'Name', min: 2, max: 100 },
  email: { label: 'Email', min: 3, max: 254 },
  subject: { label: 'Subject', min: 3, max: 120 },
  message: { label: 'Message', min: 10, max: 3000 },
};

function validateContactPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      valid: false,
      spam: false,
      errors: { form: 'Please submit a valid contact form.' },
    };
  }

  if (typeof payload.website === 'string' && payload.website.trim()) {
    return { valid: false, spam: true, errors: {} };
  }

  const values = {};
  const errors = {};

  for (const [field, rule] of Object.entries(fieldRules)) {
    const rawValue = payload[field];

    if (typeof rawValue !== 'string') {
      errors[field] = `${rule.label} is required.`;
      continue;
    }

    const value = rawValue.trim();

    if (value.length < rule.min) {
      errors[field] = `${rule.label} must be at least ${rule.min} characters.`;
      continue;
    }

    if (value.length > rule.max) {
      errors[field] = `${rule.label} must be no more than ${rule.max} characters.`;
      continue;
    }

    if (
      field !== 'message' &&
      /[\u0000-\u001f\u007f]/.test(value)
    ) {
      errors[field] = `${rule.label} contains invalid characters.`;
      continue;
    }

    if (
      field === 'email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      errors.email = 'Enter a valid email address.';
      continue;
    }

    values[field] = field === 'email' ? value.toLowerCase() : value;
  }

  return {
    valid: Object.keys(errors).length === 0,
    spam: false,
    errors,
    values,
  };
}

module.exports = validateContactPayload;
