// What a student is asked once, when they register: their year of study and date of birth.
export const YEARS = [1, 2, 3];

// Returns '' when the profile is valid, otherwise the field that is wrong: 'year' or 'birth'.
// The date of birth must be a full, real date (day, month and year), not after `today`.
export function profileError({ year, birth }, today = new Date()) {
  if (!YEARS.includes(year)) return 'year';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth || '');
  if (!m) return 'birth';
  const [y, mo, d] = m.slice(1).map(Number), date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return 'birth';
  return birth <= today.toISOString().slice(0, 10) ? '' : 'birth';
}
