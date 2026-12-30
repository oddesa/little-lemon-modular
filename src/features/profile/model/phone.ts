// US phone numbers: 10 digits, displayed as (555) 555-5555.

function digitsOnly(value: string) {
  return value.replace(/\D/g, '');
}

// Formats as the user types: "5551" → "(555) 1", "5551234567" → "(555) 123-4567".
export function formatUsPhone(input: string): string {
  const digits = digitsOnly(input).slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

// Phone is optional. If given, it must be 10 digits with a valid area code (first digit 2–9).
export function validateUsPhone(value: string): string | null {
  const digits = digitsOnly(value);
  if (digits.length === 0) return null;
  if (!/^[2-9]\d{9}$/.test(digits)) return 'Enter a 10-digit US number, like (312) 555-0123';
  return null;
}
