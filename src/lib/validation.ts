export type LeadFormValues = {
  name: string;
  phone: string;
};

export type LeadFormErrors = {
  name?: string;
  phone?: string;
};

/** Оставляет только цифры из ввода телефона (без кода страны). */
export function normalizeKzLocalPhone(input: string): string {
  return input.replace(/\D/g, "").slice(0, 10);
}

/**
 * Проверка казахстанского мобильного номера:
 * 10 цифр после +7, первая цифра — 7 (операторы KZ).
 */
export function isValidKzMobilePhone(localDigits: string): boolean {
  return /^7\d{9}$/.test(localDigits);
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};
  const name = values.name.trim();
  const phone = normalizeKzLocalPhone(values.phone);

  if (!name) {
    errors.name = "Укажите имя";
  } else if (name.length < 2) {
    errors.name = "Имя должно содержать не менее 2 символов";
  }

  if (!phone) {
    errors.phone = "Укажите номер телефона";
  } else if (!isValidKzMobilePhone(phone)) {
    errors.phone =
      "Введите номер в формате 7XX XXX XX XX (10 цифр, начинается с 7)";
  }

  return errors;
}

export function hasLeadFormErrors(errors: LeadFormErrors): boolean {
  return Boolean(errors.name || errors.phone);
}
