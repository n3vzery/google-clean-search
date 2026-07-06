'use strict';

const ACCOUNT_COOKIE_NAMES = ['SID', 'HSID', 'SSID', 'APISID', 'SAPISID', 'SIDCC'];
const COOKIE_PART_RE = /^[\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]+$/;

function isAccountCookie(name) {
  const nameUpper = name.toUpperCase();
  return ACCOUNT_COOKIE_NAMES.includes(nameUpper) ||
         nameUpper.includes('PSID') ||
         nameUpper.includes('PAPISID');
}

function isSafeCookiePart(str) {
  return typeof str === 'string' &&
         str.length > 0 &&
         !/[\r\n\0]/.test(str) &&
         COOKIE_PART_RE.test(str);
}

// Build a sanitized Cookie header and a display list for the popup.
function buildCleanCookieList(cookies, { spoofNID, fakeNID, queryUrl = '' }) {
  const cleanCookies = [];
  const displayList = [];
  let hasNID = false;

  for (const cookie of cookies) {
    const name = cookie.name;

    if (isAccountCookie(name)) continue;

    let value = cookie.value;
    let isFake = false;

    if (name === 'NID') {
      hasNID = true;
      if (spoofNID !== false && fakeNID) {
        value = fakeNID;
        isFake = true;
      }
    }

    if (!isSafeCookiePart(name) || !isSafeCookiePart(value)) {
      continue;
    }

    cleanCookies.push(`${name}=${value}`);
    displayList.push({ name, value, isFake });
  }

  if (!hasNID && queryUrl.includes('google.') && spoofNID !== false && fakeNID) {
    cleanCookies.push(`NID=${fakeNID}`);
    displayList.push({ name: 'NID', value: fakeNID, isFake: true });
  }

  return { header: cleanCookies.join('; '), displayList };
}