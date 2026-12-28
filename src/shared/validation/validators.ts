const NAME_PATTERN = /^[A-Za-z' -]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Each validator returns an error message, or null when the value is valid.
export function validateFirstName(value: string): string | null {
  const name = value.trim();
  if (name.length === 0) return 'Please enter your first name';
  if (!NAME_PATTERN.test(name)) return 'Use letters only';
  return null;
}

// Last name is optional: empty is fine, but if given it must be letters.
export function validateLastName(value: string): string | null {
  const name = value.trim();
  if (name.length === 0) return null;
  if (!NAME_PATTERN.test(name)) return 'Use letters only';
  return null;
}

export function validateEmail(value: string): string | null {
  const email = value.trim();
  if (email.length === 0) return 'Please enter your email';
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email, like name@example.com';
  return null;
}