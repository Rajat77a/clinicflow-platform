export function parsePatientAge(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || !/^\d+$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 150) return null;
  return parsed;
}

/**
 * Converts a whole-year patient age into a YYYY-MM-DD birth date that stays
 * at or before current_date in PostgreSQL and evaluates back to `ageYears`
 * under local calendar age calculation.
 */
export function dateOfBirthFromAge(ageYears: number, now = new Date()): string {
  if (!Number.isInteger(ageYears) || ageYears < 0 || ageYears > 150) {
    throw new Error("Enter a valid age");
  }
  if (ageYears === 0) {
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const localToday = `${year}-${month}-${day}`;
    const utcToday = now.toISOString().slice(0, 10);
    return localToday <= utcToday ? localToday : utcToday;
  }
  return `${now.getFullYear() - ageYears}-01-01`;
}
