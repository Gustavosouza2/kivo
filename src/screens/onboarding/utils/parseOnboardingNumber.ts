export function parseRequiredNumber(value: string, field: string) {
  const parsed = Number(value);

  if (!value || Number.isNaN(parsed)) {
    throw new Error(`Invalid ${field}`);
  }

  return parsed;
}
