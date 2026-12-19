import type { Category } from './types';

export const categories: Category[] = [
  { id: 'kennismaken', title: 'Kennismaken', emoji: '👋', color: 'bg-teal-100 text-teal-800' },
  { id: 'eten', title: 'Eten en drinken', emoji: '🥘', color: 'bg-amber-100 text-amber-800' },
  { id: 'restaurant', title: 'Restaurants', emoji: '🍽️', color: 'bg-orange-100 text-orange-800' },
  { id: 'dagelijks', title: 'Dagelijkse gesprekken', emoji: '☀️', color: 'bg-sky-100 text-sky-800' },
  { id: 'voetbal', title: 'Voetbal', emoji: '⚽', color: 'bg-emerald-100 text-emerald-800' },
  { id: 'winkelen', title: 'Winkelen', emoji: '🛍️', color: 'bg-pink-100 text-pink-800' },
  { id: 'vakantie', title: 'Vakantie', emoji: '🏝️', color: 'bg-cyan-100 text-cyan-800' },
  { id: 'tijd', title: 'Verleden, heden en toekomst', emoji: '⏳', color: 'bg-indigo-100 text-indigo-800' }
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  Category['id'],
  Category
>;
