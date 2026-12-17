// Discord embed fields have a 1024-character limit. Never silently remove text.
export const FIELD_LIMIT = 1024;
const fields = ['name', 'email', 'subject', 'message'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeContact(input) {
  return Object.fromEntries(fields.map(key => [
    key, typeof input?.[key] === 'string' ? input[key].trim() : ''
  ]));
}

export function validateContact(data) {
  const errors = {};
  for (const key of fields) {
    if (!data[key]) {
      errors[key] = key === 'subject' ? 'Please enter a subject.' : `Please enter your ${key}.`;
    } else if (data[key].length > FIELD_LIMIT) {
      errors[key] = `Please limit your ${key} to ${FIELD_LIMIT} characters.`;
    }
  }
  if (!errors.email && !emailPattern.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  return errors;
}
