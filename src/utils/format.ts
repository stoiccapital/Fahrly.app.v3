/**
 * Formatting utilities
 * Helpers for dates, phone numbers, currency, and names
 */

/**
 * Format ISO date string to locale-specific format
 * @param iso ISO 8601 date string (e.g., "2025-10-13")
 * @param locale Locale string (default: de-CH for Swiss German)
 * @returns Formatted date string
 */
export function formatDateISOToLocale(
  iso: string,
  locale = 'de-CH'
): string {
  try {
    const date = new Date(iso);
    if (isNaN(date.getTime())) {
      return iso; // Return original if invalid
    }
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}

/**
 * Format phone number with light normalization
 * @param phone Phone number string
 * @returns Formatted phone number
 */
export function formatPhone(phone: string): string {
  if (!phone) return '';
  
  // Light formatting: ensure consistent spacing for Swiss numbers
  const cleaned = phone.replace(/\s+/g, ' ').trim();
  return cleaned;
}

/**
 * Get initials from first and last name
 * @param first First name
 * @param last Last name
 * @returns Two-letter initials (e.g., "AM")
 */
export function initialsFromName(first: string, last: string): string {
  const firstInitial = first?.charAt(0)?.toUpperCase() || '';
  const lastInitial = last?.charAt(0)?.toUpperCase() || '';
  return `${firstInitial}${lastInitial}`;
}

/**
 * Format currency amount
 * @param amount Numeric amount
 * @param currency Currency code (default: CHF)
 * @param locale Locale string (default: de-CH)
 * @returns Formatted currency string
 */
export function formatCurrency(
  amount: number,
  currency = 'CHF',
  locale = 'de-CH'
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

/**
 * Check if a date is within N days from now
 * Useful for license expiry warnings
 * @param iso ISO date string
 * @param days Number of days threshold
 * @returns True if date is within threshold
 */
export function isDateWithinDays(iso: string, days: number): boolean {
  try {
    const date = new Date(iso);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const daysDiff = diff / (1000 * 60 * 60 * 24);
    return daysDiff >= 0 && daysDiff <= days;
  } catch {
    return false;
  }
}

/**
 * Check if date has passed
 * @param iso ISO date string
 * @returns True if date is in the past
 */
export function isDatePast(iso: string): boolean {
  try {
    const date = new Date(iso);
    const now = new Date();
    return date.getTime() < now.getTime();
  } catch {
    return false;
  }
}

/**
 * Debounce function execution
 * @param func Function to debounce
 * @param delay Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

