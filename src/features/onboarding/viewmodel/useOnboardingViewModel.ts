import { useState } from 'react';
import { useSession } from '@/core/session';
import { validateEmail, validateFirstName } from '../model/validation';

export function useOnboardingViewModel() {
  const { signIn } = useSession();

  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState({ firstName: false, email: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const firstNameError = validateFirstName(firstName);
  const emailError = validateEmail(email);
  const canSubmit = !firstNameError && !emailError && !isSubmitting;

  async function submit() {
    if (!canSubmit) return;
    setIsSubmitting(true);
    try {
      await signIn({
        firstName: firstName.trim(),
        email: email.trim().toLowerCase(),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    firstName,
    email,
    firstNameError: touched.firstName ? firstNameError : null,
    emailError: touched.email ? emailError : null,
    canSubmit,
    isSubmitting,
    onChangeFirstName: setFirstName,
    onChangeEmail: setEmail,
    onBlurFirstName: () => setTouched((t) => ({ ...t, firstName: true })),
    onBlurEmail: () => setTouched((t) => ({ ...t, email: true })),
    submit,
  };
}