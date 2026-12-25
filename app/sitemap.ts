import { MetadataRoute } from 'next';
import { getAllPages } from '@/lib/data';
import { PROVIDER_PROFILES } from '@/lib/profiles';

const BASE_URL = 'https://instoreindex.com';

// Date the hand-written pages below last changed. Update it when they do.
const LAST_UPDATED = '2026-12-25';

const COMPARISONS = ['mti-vs-mood-media', 'mti-vs-rockbot'];

const PAGE_TYPE_PRIORITY: Record<string, number> = {
  guide: 0.8,
  roundup: 0.7,
  vs: 0.6,
  question: 0.5,
  vertical: 0.6,
  provider: 0.7,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllPages();

  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: path ? `${BASE_URL}/${path}/` : `${BASE_URL}/`,
    lastModified: LAST_UPDATED,
    changeFrequency: 'monthly',
    priority,
  });

  return [
    entry('', 1.0),
    entry('research/background-music-pricing', 0.9),
    entry('providers', 0.9),
    entry('background-music', 0.9),
    ...PROVIDER_PROFILES.map((slug) => entry(`analysis/${slug}`, 0.8)),
    ...COMPARISONS.map((slug) => entry(`analysis/${slug}`, 0.8)),
    entry('about', 0.6),
    ...pages.map((page) => entry(page.slug, PAGE_TYPE_PRIORITY[page.page_type] ?? 0.5)),
  ];
}
