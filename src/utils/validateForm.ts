export interface ContactFormData {
  name: string
  email: string
  message: string
}

export interface ValidationResult {
  valid: boolean
  errors: Partial<Record<keyof ContactFormData, string>>
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateForm(data: ContactFormData): ValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {}

  if (!data.name.trim()) {
    errors.name = 'Name is required'
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!emailRegex.test(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.message.trim()) {
    errors.message = 'Message is required'
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}
