/* ISO-2 travels with the dial code because Meta matches on the country, and
   +1 and +7 are each shared by two of them. India first, then A to Z. */
export const COUNTRIES = [
  { iso: 'in', dial: '91', label: 'India' },
  { iso: 'au', dial: '61', label: 'Australia' },
  { iso: 'bh', dial: '973', label: 'Bahrain' },
  { iso: 'ca', dial: '1', label: 'Canada' },
  { iso: 'fr', dial: '33', label: 'France' },
  { iso: 'de', dial: '49', label: 'Germany' },
  { iso: 'ie', dial: '353', label: 'Ireland' },
  { iso: 'il', dial: '972', label: 'Israel' },
  { iso: 'it', dial: '39', label: 'Italy' },
  { iso: 'kz', dial: '7', label: 'Kazakhstan' },
  { iso: 'kw', dial: '965', label: 'Kuwait' },
  { iso: 'my', dial: '60', label: 'Malaysia' },
  { iso: 'np', dial: '977', label: 'Nepal' },
  { iso: 'nl', dial: '31', label: 'Netherlands' },
  { iso: 'nz', dial: '64', label: 'New Zealand' },
  { iso: 'om', dial: '968', label: 'Oman' },
  { iso: 'pl', dial: '48', label: 'Poland' },
  { iso: 'pt', dial: '351', label: 'Portugal' },
  { iso: 'qa', dial: '974', label: 'Qatar' },
  { iso: 'ru', dial: '7', label: 'Russia' },
  { iso: 'sa', dial: '966', label: 'Saudi Arabia' },
  { iso: 'sg', dial: '65', label: 'Singapore' },
  { iso: 'za', dial: '27', label: 'South Africa' },
  { iso: 'es', dial: '34', label: 'Spain' },
  { iso: 'lk', dial: '94', label: 'Sri Lanka' },
  { iso: 'se', dial: '46', label: 'Sweden' },
  { iso: 'ch', dial: '41', label: 'Switzerland' },
  { iso: 'ae', dial: '971', label: 'UAE' },
  { iso: 'gb', dial: '44', label: 'UK' },
  { iso: 'us', dial: '1', label: 'USA' },
] as const;

/**
 * The number without its country code or trunk zero. Autofill and paste often
 * bring "+91 98..." or "098..." even though the code has its own picker.
 */
export function subscriberDigits(raw: string, iso: string, dial: string) {
  const typed = raw.trim();
  let digits = typed.replace(/\D/g, '').replace(/^00/, '');
  const hasCode = /^(\+|00)/.test(typed) || (iso === 'in' && digits.length === 12);
  if (hasCode && digits.startsWith(dial)) digits = digits.slice(dial.length);
  return digits.replace(/^0+/, '');
}

export const validSubscriber = (digits: string, iso: string) =>
  iso === 'in' ? digits.length === 10 : digits.length >= 7 && digits.length <= 12;
