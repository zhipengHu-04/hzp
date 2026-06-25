const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function createCaptcha(random = Math.random) {
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += CHARS[Math.floor(random() * CHARS.length)];
  }
  return code;
}

export function isCaptchaMatch(input, expected) {
  return String(input || '').trim().toUpperCase() === String(expected || '').trim().toUpperCase();
}
