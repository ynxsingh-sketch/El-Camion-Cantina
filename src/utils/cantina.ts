import type { DietaryTag, MenuCategory, MenuItem } from '../data/cantinaData';

export type MenuFilterCategory = 'All' | MenuCategory;
export type DietaryFilter = 'All' | DietaryTag;

export interface ReservationEnquiryInput {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

export type ReservationErrors = Partial<Record<keyof ReservationEnquiryInput, string>>;

export function filterMenuItems(
  items: MenuItem[],
  category: MenuFilterCategory,
  dietary: DietaryFilter = 'All',
): MenuItem[] {
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesDietary =
      dietary === 'All' || (item.dietary !== undefined && item.dietary.includes(dietary));
    return matchesCategory && matchesDietary;
  });
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function validateReservationEnquiry(
  input: ReservationEnquiryInput,
): ReservationErrors {
  const errors: ReservationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.date.trim()) {
    errors.date = 'Please choose a preferred date.';
  }

  if (!input.time.trim()) {
    errors.time = 'Please select a preferred time.';
  }

  const guestCount = Number(input.guests);
  if (!input.guests.trim() || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 20) {
    errors.guests = 'Please specify between 1 and 20 guests.';
  }

  return errors;
}

export function formatReservationSummary(input: ReservationEnquiryInput): string {
  const lines = [
    'Reservation Enquiry — El Camion Cantina (194 Avenue A, NYC)',
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Date: ${input.date.trim()}`,
    `Time: ${input.time.trim()}`,
    `Guests: ${input.guests.trim()}`,
  ];

  if (input.message.trim()) {
    lines.push(`Notes: ${input.message.trim()}`);
  }

  return lines.join('\n');
}

export function buildReservationMailtoUrl(
  input: ReservationEnquiryInput,
  recipientEmail: string,
): string {
  const subject = encodeURIComponent(
    `Reservation Enquiry — ${input.name.trim()} (${input.date.trim()} at ${input.time.trim()})`,
  );
  const body = encodeURIComponent(formatReservationSummary(input));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function getNextGalleryIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}
