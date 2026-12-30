import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_NUMBER_INTL,
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  filterItemsByCategory,
  formatJakartaEditionDate,
  getInitialLanguage,
  getInitialTheme,
  normalizeIndonesianWhatsAppNumber,
  shouldSkipSplash,
} from './whatsapp';

test('normalizes local Indonesian number to international 62 format', () => {
  assert.equal(normalizeIndonesianWhatsAppNumber(WHATSAPP_NUMBER_LOCAL), WHATSAPP_NUMBER_INTL);
  assert.equal(normalizeIndonesianWhatsAppNumber('0814-0161-0376'), '6281401610376');
  assert.equal(normalizeIndonesianWhatsAppNumber('+62 814 0161 0376'), '6281401610376');
});

test('builds localized WhatsApp booking URLs without exposing pricing text', () => {
  const idUrl = buildWhatsAppUrl({
    lang: 'id',
    serviceTitle: 'Massage Lulur',
    area: 'Kemang',
    context: 'service',
  });
  assert.ok(idUrl.startsWith('https://wa.me/6281401610376?text='));
  const decodedId = decodeURIComponent(idUrl.split('?text=')[1]);
  assert.match(decodedId, /Massage Lulur/);
  assert.match(decodedId, /Kemang/);
  assert.doesNotMatch(decodedId, /Rp|USD|\$/i);

  const enUrl = buildWhatsAppUrl({
    lang: 'en',
    serviceTitle: 'Swedish Massage',
    context: 'service',
  });
  const decodedEn = decodeURIComponent(enUrl.split('?text=')[1]);
  assert.match(decodedEn, /Swedish Massage/);
  assert.match(decodedEn, /24-hour outcall/i);
});

test('formats Jakarta edition date in Indonesian and English', () => {
  const sample = new Date('2026-06-15T10:00:00Z');
  const en = formatJakartaEditionDate('en', sample);
  const id = formatJakartaEditionDate('id', sample);
  assert.match(en, /2026/);
  assert.match(id, /2026/);
  assert.notEqual(en, id);
});

test('resolves initial language, theme, and splash bypass deterministically', () => {
  assert.equal(getInitialLanguage('?lang=id', 'en'), 'id');
  assert.equal(getInitialLanguage('', 'id'), 'id');
  assert.equal(getInitialLanguage('', null), 'en');
  assert.equal(getInitialTheme('dark'), 'dark');
  assert.equal(getInitialTheme(null), 'light');
  assert.equal(shouldSkipSplash('?autostart=1'), true);
  assert.equal(shouldSkipSplash(''), false);
});

test('filters service catalog cleanly by category without mutating source', () => {
  const sample = [
    { id: '1', category: 'signature' as const },
    { id: '2', category: 'therapeutic' as const },
    { id: '3', category: 'heritage' as const },
  ];
  assert.equal(filterItemsByCategory(sample, 'all').length, 3);
  assert.deepEqual(
    filterItemsByCategory(sample, 'therapeutic').map((i) => i.id),
    ['2'],
  );
  assert.equal(buildWhatsAppMessage({ lang: 'id', context: 'urgent' }).includes('24 jam'), true);
});
