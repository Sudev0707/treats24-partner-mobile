export const validateInput = (input: string, type: 'email' | 'password' | 'text' | 'number'): { value: boolean; error?: string } => {
  if (!input.trim()) {
    return { value: false, error: `${type} is required` };
  }

  if (type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input)) {
      return { value: false, error: 'Invalid email format' };
    }
  } else if (type === 'password') {
    if (input.length < 6) {
      return { value: false, error: 'Password must be at least 6 characters' };
    }
  } else if (type === 'text') {
    // For text, just check if not empty
  } else if (type === 'number') {
    if (isNaN(Number(input))) {
      return { value: false, error: 'Invalid number' };
    }
  }

  return { value: true };
};
