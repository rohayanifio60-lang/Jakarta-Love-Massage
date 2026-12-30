import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_READER_COUNT,
  formatReaderCount,
  getArticleReaderCount,
  getInitialThemePreference,
  getInitialTotalReaders,
  getJakartaClockInfo,
  resolveJakartaTheme,
} from './jakartaTime';

test('computes Jakarta GMT+7 clock and daytime/nighttime accurately', () => {
  // 05:00 UTC == 12:00 WIB (daytime)
  const noonJakarta = new Date('2026-06-15T05:00:00Z');
  const noonInfo = getJakartaClockInfo(noonJakarta);
  assert.equal(noonInfo.hour, 12);
  assert.equal(noonInfo.isDaytime, true);
  assert.equal(noonInfo.formattedTime, '12:00 WIB (GMT+7)');
  assert.equal(resolveJakartaTheme('auto', noonJakarta), 'light');

  // 14:30 UTC == 21:30 WIB (nighttime)
  const nightJakarta = new Date('2026-06-15T14:30:00Z');
  const nightInfo = getJakartaClockInfo(nightJakarta);
  assert.equal(nightInfo.hour, 21);
  assert.equal(nightInfo.isDaytime, false);
  assert.equal(nightInfo.formattedTime, '21:30 WIB (GMT+7)');
  assert.equal(resolveJakartaTheme('auto', nightJakarta), 'dark');
});

test('manual theme preferences override Jakarta auto clock', () => {
  const nightJakarta = new Date('2026-06-15T14:30:00Z');
  assert.equal(resolveJakartaTheme('light', nightJakarta), 'light');
  assert.equal(getInitialThemePreference(null), 'auto');
  assert.equal(getInitialThemePreference('dark'), 'dark');
});

test('reader counters start at 9689 and climb upward cleanly', () => {
  assert.equal(BASE_READER_COUNT, 9689);
  assert.equal(getInitialTotalReaders(null), 9689);
  assert.equal(getInitialTotalReaders('500'), 9689);
  assert.equal(getInitialTotalReaders('9745'), 9745);
  assert.equal(getArticleReaderCount(0), 9689);
  assert.ok(getArticleReaderCount(1) > 9689);
  assert.equal(getArticleReaderCount(0, 3), 9692);
  assert.equal(formatReaderCount(9689, 'id'), '9.689');
  assert.equal(formatReaderCount(9689, 'en'), '9,689');
});
