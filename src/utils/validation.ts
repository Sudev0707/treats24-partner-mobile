
// 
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
    if (input.length < 8) {
      return { value: false, error: 'Password must be at least 8 characters' };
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

export const validateAddress = (input: string): { value: boolean; error?: string } => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: false, error: 'Address is required' };
  }
  if (trimmed.length < 5) {
    return { value: false, error: 'Address must be at least 5 characters' };
  }
  if (trimmed.length > 200) {
    return { value: false, error: 'Address must be at most 200 characters' };
  }
  if (/^\d+$/.test(trimmed)) {
    return { value: false, error: 'Address cannot contain only numbers' };
  }
  const allowedRegex = /^[a-zA-Z0-9,.\/-]+$/;
  if (!allowedRegex.test(trimmed)) {
    return { value: false, error: 'Address can only contain alphanumeric characters, comma, period, hyphen, and forward slash' };
  }
  return { value: true };
};

export const validateRestaurantName = (input: string): { value: boolean; error?: string } => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: false, error: 'Restaurant name is required' };
  }
  if (trimmed.length < 3) {
    return { value: false, error: 'Restaurant name must be at least 3 characters' };
  }
  if (trimmed.length > 100) {
    return { value: false, error: 'Restaurant name must be at most 100 characters' };
  }
  if (/^\d+$/.test(trimmed)) {
    return { value: false, error: 'Restaurant name cannot be only numbers' };
  }
  const allowedRegex = /^[a-zA-Z0-9\s&-]+$/;
  if (!allowedRegex.test(trimmed)) {
    return { value: false, error: 'Special characters are not allowed' };
    // return { value: false, error: 'Restaurant name can only contain alphabets, numbers, spaces, &, and -' };
  }
  return { value: true };
};

export const validateCity = (input: string): { value: boolean; error?: string } => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: false, error: 'City is required' };
  }
  if (trimmed.length > 50) {
    return { value: false, error: 'City must be at most 50 characters' };
  }
  const allowedRegex = /^[a-zA-Z\s]+$/;
  if (!allowedRegex.test(trimmed)) {
    return { value: false, error: 'City can only contain alphabets and spaces' };
  }
  return { value: true };
};

export const validatePinCode = (input: string): { value: boolean; error?: string } => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: false, error: 'Pin code is required' };
  }
  if (trimmed.length !== 6) {
    return { value: false, error: 'Pin code must be exactly 6 digits' };
  }
  if (!/^\d{6}$/.test(trimmed)) {
    return { value: false, error: 'Pin code must contain only numeric digits' };
  }
  if (trimmed.startsWith('0')) {
    return { value: false, error: 'Pin code cannot start with 0' };
  }
  return { value: true };
};

export const validateContactNumber = (input: string): { value: boolean; error?: string } => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: false, error: 'Contact number is required' };
  }
  if (trimmed.length !== 10) {
    return { value: false, error: 'Contact number must be exactly 10 digits' };
  }
  if (!/^\d{10}$/.test(trimmed)) {
    return { value: false, error: 'Contact number must contain only numeric digits' };
  }
  if (!/^[6-9]/.test(trimmed)) {
    return { value: false, error: 'Contact number must start with 6, 7, 8, or 9' };
  }
 
  return { value: true };
};
