export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const UA_PHONE_REGEX = /^\+380 \(\d{2}\) \d{3}-\d{2}-\d{2}$/;
export const NAME_REGEX = /^[А-Яа-яІіЇїЄєҐґA-Za-z'\-\s]{2,50}$/;

/** Auto-formats user input into +380 (XX) XXX-XX-XX */
export function formatUaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  let body = digits;
  if (body.startsWith('380')) {
    body = body.slice(3);
  } else if (body.startsWith('0')) {
    body = body.slice(1);
  }
  body = body.slice(0, 9);

  if (body.length === 0) return '';
  let result = '+380';
  if (body.length > 0) result += ` (${body.slice(0, 2)}`;
  if (body.length >= 2) result += ')';
  if (body.length > 2) result += ` ${body.slice(2, 5)}`;
  if (body.length > 5) result += `-${body.slice(5, 7)}`;
  if (body.length > 7) result += `-${body.slice(7, 9)}`;
  return result;
}
