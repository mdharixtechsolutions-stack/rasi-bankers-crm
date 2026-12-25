/**
 * Pledge360 - Formatting Utilities
 * Defensive helpers for currency, dates, grams, and phone numbers.
 */

/**
 * Formats a number to Indian Rupee notation (₹X,XX,XXX).
 * Returns '₹0' if input is null or undefined.
 */
export function formatINR(val) {
  const num = Math.round(Number(val) || 0);
  return `₹${num.toLocaleString('en-IN')}`;
}

/**
 * Formats gold weight with 3 decimal precision (e.g. '12.450g').
 */
export function formatGrams(val) {
  const num = Number(val) || 0;
  return `${num.toFixed(3)}g`;
}

/**
 * Formats an ISO (YYYY-MM-DD) or DD/MM/YYYY date string to Indian standard DD/MM/YYYY.
 */
export function formatDate(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return '-';
  const clean = isoStr.trim().split('T')[0];
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(clean)) return clean;
  const parts = clean.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return clean;
}

/**
 * Parses a DD/MM/YYYY or YYYY-MM-DD date string into canonical YYYY-MM-DD ISO format.
 * Returns '' if invalid.
 */
export function parseDateToISO(input) {
  if (!input || typeof input !== 'string') return '';
  const clean = input.trim().split('T')[0];
  const isoMatch = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    const dt = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
    if (
      dt.getUTCFullYear() === Number(y) &&
      dt.getUTCMonth() + 1 === Number(m) &&
      dt.getUTCDate() === Number(d)
    ) {
      return `${y}-${m}-${d}`;
    }
    return '';
  }
  const dmyMatch = clean.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmyMatch) {
    const d = dmyMatch[1].padStart(2, '0');
    const m = dmyMatch[2].padStart(2, '0');
    const y = dmyMatch[3];
    const dt = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
    if (
      dt.getUTCFullYear() === Number(y) &&
      dt.getUTCMonth() + 1 === Number(m) &&
      dt.getUTCDate() === Number(d)
    ) {
      return `${y}-${m}-${d}`;
    }
    return '';
  }
  return '';
}

/**
 * Auto-formats digits typed into a DD/MM/YYYY text input.
 */
export function maskDDMMYYYY(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

/**
 * Formats 10-digit mobile number with +91 prefix.
 */
export function formatPhone(phone) {
  const clean = String(phone || '').replace(/\D/g, '');
  if (clean.length === 10) {
    return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
  }
  return phone || '-';
}

/**
 * Formats signed variance currency (+₹1,200 or -₹800).
 */
export function formatSignedCurrency(val) {
  const num = Math.round(Number(val) || 0);
  if (num > 0) return `+₹${num.toLocaleString('en-IN')}`;
  if (num < 0) return `-₹${Math.abs(num).toLocaleString('en-IN')}`;
  return '₹0';
}
