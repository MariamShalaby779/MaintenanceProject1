// Unit-testable pure functions
function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") throw new Error("Inputs must be numbers");
  return a + b;
}

function capitalize(str) {
  if (typeof str !== "string") throw new Error("Input must be a string");
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function uniqueArray(arr) {
  if (!Array.isArray(arr)) throw new Error("Input must be an array");
  return [...new Set(arr)];
}

function getFullName(user) {
  if (!user || typeof user !== "object") throw new Error("Input must be an object");
  if (!user.first || !user.last) throw new Error("User must have first and last name");
  return `${user.first} ${user.last}`;
}

module.exports = { add, capitalize, uniqueArray, getFullName };
