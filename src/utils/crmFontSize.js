const CRM_FONT_SIZE_KEY = 'pledge360_crm_font_size';
export const DEFAULT_CRM_FONT_SIZE = 16;
export const MIN_CRM_FONT_SIZE = 12;
export const MAX_CRM_FONT_SIZE = 22;

export function clampCrmFontSize(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return DEFAULT_CRM_FONT_SIZE;
  return Math.min(MAX_CRM_FONT_SIZE, Math.max(MIN_CRM_FONT_SIZE, Math.round(num)));
}

export function getCrmFontSize() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_CRM_FONT_SIZE;
    const saved = window.localStorage.getItem(CRM_FONT_SIZE_KEY);
    return saved ? clampCrmFontSize(saved) : DEFAULT_CRM_FONT_SIZE;
  } catch {
    return DEFAULT_CRM_FONT_SIZE;
  }
}

export function applyCrmFontSize(sizePx) {
  const clamped = clampCrmFontSize(sizePx);
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.style.fontSize = `${clamped}px`;
    }
    if (typeof window !== 'undefined') {
      if (window.localStorage) {
        window.localStorage.setItem(CRM_FONT_SIZE_KEY, String(clamped));
      }
      window.dispatchEvent(new CustomEvent('pledge360:font-size-change', { detail: clamped }));
    }
  } catch {
    // Ignore storage/DOM errors in restricted environments
  }
  return clamped;
}
