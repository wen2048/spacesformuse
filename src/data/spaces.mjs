// Unified catalog export
import { SPACES_A } from './spaces-a.mjs';
import { SPACES_B, HUBS as HUBS_BASE } from './spaces-b.mjs';
import { SPACES_C, EXTRA_HUBS } from './spaces-c.mjs';
import { SPACES_THREADS } from './spaces-threads.mjs';
import { SPACES_D, HUBS_D } from './spaces-d.mjs';
import { SPACES_E } from './spaces-e.mjs';

export const SPACES = [...SPACES_A, ...SPACES_B, ...SPACES_C, ...SPACES_THREADS, ...SPACES_D, ...SPACES_E].sort((a, b) => a.order - b.order);
export const HUBS = [...HUBS_BASE, ...EXTRA_HUBS, ...HUBS_D].sort((a, b) => b.signalScore - a.signalScore);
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
