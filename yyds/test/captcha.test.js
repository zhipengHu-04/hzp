import test from 'node:test';
import assert from 'node:assert/strict';
import { createCaptcha, isCaptchaMatch } from '../src/utils/captcha.js';

test('createCaptcha returns a four character uppercase code', () => {
  const code = createCaptcha(() => 0);

  assert.equal(code, 'AAAA');
  assert.match(code, /^[A-Z0-9]{4}$/);
});

test('isCaptchaMatch ignores case and surrounding spaces', () => {
  assert.equal(isCaptchaMatch(' a9K2 ', 'A9K2'), true);
  assert.equal(isCaptchaMatch('A9K1', 'A9K2'), false);
});
