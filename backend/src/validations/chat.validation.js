const sanitize = (value) => String(value ?? "").trim();

const isValidUsername = (value) => /^[a-zA-Z0-9_]{2,20}$/.test(sanitize(value));
const isValidRoom = (value) => /^[a-zA-Z0-9_-]{1,30}$/.test(sanitize(value));
const isValidText = (value) => {
  const text = sanitize(value);
  return text.length >= 1 && text.length <= 1000;
};

module.exports = { sanitize, isValidUsername, isValidRoom, isValidText };
