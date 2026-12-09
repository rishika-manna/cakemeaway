import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryWhatsAppUrl,
  buildStyleEnquiryUrl,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  sanitizePhoneDigits,
  validateEnquiryForm,
  type EnquiryFormInput,
} from './whatsapp';
import { BAKERY_CONFIG, CAKE_GALLERY_ITEMS } from '../config/bakeryConfig';

const VALID_INPUT: EnquiryFormInput = {
  name: 'Ananya Sen',
  contactNumber: '+91 98765 43210',
  occasion: 'Birthday',
  cakeType: 'Bento Cake',
  approxSize: 'Intimate celebration for 2–4',
  preferredDate: '2026-12-24',
  inspiration: 'Pastel pink heart Lambeth with pearls',
  additionalNotes: '100% eggless please',
};

test('sanitizePhoneDigits strips spaces, pluses, and hyphens', () => {
  assert.equal(sanitizePhoneDigits('+91 79922-18591'), '917992218591');
});

test('validateEnquiryForm rejects missing required fields', () => {
  const result = validateEnquiryForm({
    name: 'A',
    contactNumber: '123',
    occasion: '',
    cakeType: '',
    approxSize: '',
    preferredDate: '',
    inspiration: '',
    additionalNotes: '',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.contactNumber);
  assert.ok(result.errors.occasion);
  assert.ok(result.errors.cakeType);
  assert.ok(result.errors.preferredDate);
});

test('validateEnquiryForm accepts complete valid enquiry input', () => {
  const result = validateEnquiryForm(VALID_INPUT);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppUrl points strictly to +91 7992218591 with encoded message', () => {
  const url = buildWhatsAppUrl();
  assert.ok(url.startsWith('https://wa.me/917992218591?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Cake Me Away'));
});

test('buildStyleEnquiryUrl includes specific cake inspiration title and category', () => {
  const url = buildStyleEnquiryUrl('Ribbon Bow Bento Box', 'Bento Cake Inspiration');
  assert.ok(url.startsWith('https://wa.me/917992218591?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Ribbon Bow Bento Box'));
  assert.ok(decoded.includes('Bento Cake Inspiration'));
});

test('formatEnquiryMessage and buildEnquiryWhatsAppUrl preserve all user fields without falsely confirming an order', () => {
  const message = formatEnquiryMessage(VALID_INPUT);
  assert.ok(message.includes('Ananya Sen'));
  assert.ok(message.includes('Birthday'));
  assert.ok(message.includes('Bento Cake'));
  assert.ok(message.includes('2026-12-24'));
  assert.ok(message.includes('Pastel pink heart Lambeth with pearls'));
  assert.equal(message.toLowerCase().includes('order confirmed'), false);

  const url = buildEnquiryWhatsAppUrl(VALID_INPUT);
  assert.ok(url.startsWith('https://wa.me/917992218591?text='));
});

test('bakeryConfig keeps unconfirmed location unpublished and includes all 7 authentic gallery photos', () => {
  assert.equal(BAKERY_CONFIG.operatingLocation.confirmed, false);
  assert.equal(
    BAKERY_CONFIG.operatingLocation.unconfirmedPublicLabel.includes('Bengaluru'),
    false,
  );
  assert.equal(
    BAKERY_CONFIG.operatingLocation.unconfirmedPublicLabel.includes('Chaibasa'),
    false,
  );
  assert.equal(CAKE_GALLERY_ITEMS.length, 7);
});
