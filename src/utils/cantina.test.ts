import test from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_MENU_ITEMS } from '../data/cantinaData';
import {
  buildReservationMailtoUrl,
  filterMenuItems,
  formatPrice,
  formatReservationSummary,
  getNextGalleryIndex,
  validateReservationEnquiry,
} from './cantina';

test('filterMenuItems filters by category and dietary preference', () => {
  const tacos = filterMenuItems(SAMPLE_MENU_ITEMS, 'Tacos', 'All');
  assert.equal(tacos.length, 4);
  assert.ok(tacos.every((item) => item.category === 'Tacos'));

  const vegBurritos = filterMenuItems(SAMPLE_MENU_ITEMS, 'Burritos', 'Vegetarian');
  assert.equal(vegBurritos.length, 1);
  assert.equal(vegBurritos[0].id, 'burrito-verdurita');

  const allItems = filterMenuItems(SAMPLE_MENU_ITEMS, 'All', 'All');
  assert.equal(allItems.length, SAMPLE_MENU_ITEMS.length);
});

test('formatPrice formats tabular USD strings consistently', () => {
  assert.equal(formatPrice(16), '$16.00');
  assert.equal(formatPrice(7.5), '$7.50');
});

test('validateReservationEnquiry catches missing and invalid fields', () => {
  const emptyErrors = validateReservationEnquiry({
    name: '',
    email: 'not-an-email',
    date: '',
    time: '',
    guests: '0',
    message: '',
  });

  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.date);
  assert.ok(emptyErrors.time);
  assert.ok(emptyErrors.guests);
});

test('validateReservationEnquiry passes for valid enquiry input', () => {
  const validErrors = validateReservationEnquiry({
    name: 'Elena Morales',
    email: 'elena@example.com',
    date: '2026-12-30',
    time: '7:30 PM',
    guests: '4',
    message: 'Patio seating if available',
  });

  assert.deepEqual(validErrors, {});
});

test('buildReservationMailtoUrl and formatReservationSummary encode enquiry details', () => {
  const input = {
    name: 'Elena Morales',
    email: 'elena@example.com',
    date: '2026-12-30',
    time: '7:30 PM',
    guests: '4',
    message: 'Celebrating a birthday',
  };

  const summary = formatReservationSummary(input);
  assert.match(summary, /Elena Morales/);
  assert.match(summary, /Celebrating a birthday/);

  const mailto = buildReservationMailtoUrl(input, 'elcamionnyc194@gmail.com');
  assert.ok(mailto.startsWith('mailto:elcamionnyc194@gmail.com?subject='));
  assert.ok(mailto.includes('Elena%20Morales'));
});

test('getNextGalleryIndex wraps circularly in both directions', () => {
  assert.equal(getNextGalleryIndex(0, 'prev', 6), 5);
  assert.equal(getNextGalleryIndex(5, 'next', 6), 0);
  assert.equal(getNextGalleryIndex(2, 'next', 6), 3);
  assert.equal(getNextGalleryIndex(2, 'prev', 6), 1);
});
