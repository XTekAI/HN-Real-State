export type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  interest: "terreno" | "casa" | "unsure";
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormData, "required" | "invalid">>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) errors.name = "required";
  if (!data.phone.trim()) errors.phone = "required";
  if (!data.message.trim()) errors.message = "required";

  if (!data.email.trim()) {
    errors.email = "required";
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = "invalid";
  }

  return errors;
}
