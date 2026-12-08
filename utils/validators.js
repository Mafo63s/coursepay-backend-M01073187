/**
 * Checks that a customer name contains only letters and spaces.
 * @param {unknown} value
 * @returns {boolean}
 */
function isValidName(value) {
  return typeof value === 'string' && /^[A-Za-z\s]+$/.test(value.trim()) && value.trim().length > 0;
}

/**
 * Checks that a phone number contains digits only.
 * @param {unknown} value
 * @returns {boolean}
 */
function isValidPhone(value) {
  return typeof value === 'string' && /^[0-9]+$/.test(value.trim());
}

module.exports = {
  isValidName,
  isValidPhone
};
