import { describe, expect, it } from "vitest";

import { calculateArea, calculateSlope, convertMeters } from "./calculators";

describe("حاسبات مساعد المهندس", () => {
  it("تحسب مساحة مستطيل بالمتر المربع", () => {
    expect(calculateArea(5, 4)).toBe(20);
  });

  it("ترفض القيم غير الموجبة", () => {
    expect(calculateArea(0, 4)).toBeNull();
    expect(calculateSlope(1, 0)).toBeNull();
  });

  it("تعيد نسبة الميل والزاوية التقريبية", () => {
    const result = calculateSlope(1, 10);
    expect(result?.ratio).toBe(10);
    expect(result?.angle).toBeCloseTo(5.71, 1);
  });

  it("تحول المتر إلى سنتيمتر", () => {
    expect(convertMeters(2, "cm")).toBe(200);
  });
});
