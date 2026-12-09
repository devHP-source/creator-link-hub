// Intl's compact notation is not used: in Italian it does not abbreviate thousands ("11.600").
const UNITS = [
  { threshold: 1_000_000, suffix: 'M' },
  { threshold: 1_000, suffix: 'K' },
];

const MAX_FRACTION_DIGITS = 1;

// 11600 → "11.6K" (en) / "11,6K" (it); values below 1,000 stay whole.
export function formatCompactCount(value, language) {
  const formatter = new Intl.NumberFormat(language, { maximumFractionDigits: MAX_FRACTION_DIGITS });
  const unit = UNITS.find(({ threshold }) => Math.abs(value) >= threshold);
  if (!unit) return formatter.format(value);

  // Truncate instead of rounding, so 999,950 never shows as "1000K".
  const factor = 10 ** MAX_FRACTION_DIGITS;
  const scaled = Math.trunc((value * factor) / unit.threshold) / factor;
  return `${formatter.format(scaled)}${unit.suffix}`;
}
