// Unified catalog export
import { SPACES_A } from './spaces-a.mjs';
import { SPACES_B, HUBS } from './spaces-b.mjs';

export const SPACES = [...SPACES_A, ...SPACES_B].sort((a, b) => a.order - b.order);
export { HUBS };
export const ALL_ITEMS = [...SPACES, ...HUBS];

export const CATEGORY_KEYS = [
  'all',
  'trending',
  'new',
  'companions',
  'fandom',
  'pets',
  'learning',
  'games',
  'lifestyle',
  'productivity',
  'skills',
  'prompts',
  'templates',
];

// Dedicated SEO landing routes generated for every locale
export const CATEGORY_PAGES = [
  'templates',
  'prompts',
  'skills',
  'companions',
  'fandom',
  'pets',
  'learning',
  'games',
  'lifestyle',
  'productivity',
];
