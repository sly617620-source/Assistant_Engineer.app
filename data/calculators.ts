export function calculateArea(length: number, width: number) {
  if (!Number.isFinite(length) || !Number.isFinite(width) || length <= 0 || width <= 0) return null;
  return length * width;
}

export function calculateSlope(rise: number, run: number) {
  if (!Number.isFinite(rise) || !Number.isFinite(run) || rise < 0 || run <= 0) return null;
  const ratio = (rise / run) * 100;
  const angle = Math.atan(rise / run) * (180 / Math.PI);
  return { ratio, angle };
}

export function convertMeters(value: number, unit: "cm" | "mm" | "ft") {
  if (!Number.isFinite(value) || value < 0) return null;
  if (unit === "cm") return value * 100;
  if (unit === "mm") return value * 1000;
  return value * 3.28084;
}

export function toNumber(value: string) {
  const parsed = Number(value.replace(",", ".").trim());
  return Number.isFinite(parsed) ? parsed : NaN;
}
