const calculateDiscount = require("./discount");

describe("calculateDiscount", () => {

  test("should apply VIP discount", () => {
    expect(calculateDiscount(100, "vip")).toBe(80);
  });

  test("should apply regular discount", () => {
    expect(calculateDiscount(100, "regular")).toBe(95);
  });

  test("should return original price for unknown customer type", () => {
    expect(calculateDiscount(100, "guest")).toBe(100);
  });

  test("should correctly handle price = 0", () => {
    expect(calculateDiscount(0, "vip")).toBe(0);
  });

  test("should throw error for negative price", () => {
    expect(() => {
      calculateDiscount(-10, "vip");
    }).toThrow("Invalid price");
  });

});