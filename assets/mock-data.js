'use strict';

// One offline demo account. The verifier covers the account and password together.
const demoAccount = {
  salt: 't3NQGYG4rCJ+J4bH+KBOSg==',
  verifier: '/miUkVdXCe5VxAqgDHlhML99blaX9PRVMLGdPYyxK/A=',
  sessionKey: 'portal.demo.lastFour',

  async matches(account, password) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw', encoder.encode(account + '\0' + password), 'PBKDF2', false, ['deriveBits']
    );
    const bits = await crypto.subtle.deriveBits({
      name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: encoder.encode(this.salt)
    }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits))) === this.verifier;
  },

  get maskedId() {
    try {
      const suffix = sessionStorage.getItem(this.sessionKey);
      return /^\d{4}$/.test(suffix) ? '••••' + suffix : '';
    } catch {
      return '';
    }
  },

  signOut() {
    if (this.maskedId) sessionStorage.removeItem(this.sessionKey);
  }
};
