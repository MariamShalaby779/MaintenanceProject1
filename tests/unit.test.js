const { add, capitalize, uniqueArray, getFullName } = require("../src/utils");

describe("Unit Tests — utils.js", () => {

  describe("add()", () => {
    test("adds two positive numbers [2+3=5]", () => expect(add(2, 3)).toBe(5));
    test("adds negative numbers [-1-4=-5]", () => expect(add(-1, -4)).toBe(-5));
    test("adds zero [0+5=5]", () => expect(add(0, 5)).toBe(5));
    test("handles floating point addition",()=>expect(add(0.4,0.7)).toBeCloseTo(1.1));
    test("result greater than sum [4+5>8]",()=>expect(add(4,5)).toBeGreaterThan(8));
    test("throws if not numbers", () => expect(() => add("a", 1)).toThrow("Inputs must be numbers"));
  });

  describe("capitalize()", () => {
    test("capitalizes first letter", () => expect(capitalize("hello")).toMatch(/^[A-Z][a-z]+$/)); // start capital then have one letter or more all are small
    test("handles empty string", () => expect(capitalize("")).toHaveLength(0));
    test("throws on non-string", () => expect(() => capitalize(123)).toThrow("Input must be a string"));
  });

  describe("uniqueArray()", () => {
    test("removes duplicates", () => expect(uniqueArray([1, 2, 2, 3])).toEqual([1, 2, 3]));
    test("handles empty array", () => expect(uniqueArray([])).toEqual([]));
    test("returns same array when no duplicates", () => expect(uniqueArray([1, 2, 3])).toEqual([1, 2, 3]));
    test("result has correct length after removing duplicates", () => expect(uniqueArray([1, 2, 2, 3])).toHaveLength(3));
    test("throws on non-array", () => expect(() => uniqueArray("not array")).toThrow());
  });

  describe("getFullName()", () => {
    test("returns full name", () => expect(getFullName({ first: "John", last: "Doe" })).toEqual("John Doe"));
    test("throws on missing last", () => expect(() => getFullName({ first: "John" })).toThrow());
    test("throws on null input", () => expect(() => getFullName(null)).toThrow());
  });

});
