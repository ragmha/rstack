export function rate(kilograms) {
  if (!(kilograms > 0)) throw new RangeError('weight must be positive');
  return kilograms <= 2 ? 5 : 5 + Math.ceil(kilograms - 2) * 1.5;
}
