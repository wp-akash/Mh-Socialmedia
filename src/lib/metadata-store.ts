import { readJson, writeJson } from '@/lib/content-storage';

export interface MetadataItem {
  id: string;
  name: string;
  slug: string;
}

export type MetadataType = 'categories' | 'tags';

const toItems = (names: string[]): MetadataItem[] => names.map(createMetadataItem);

const DEFAULT_ITEMS: Record<MetadataType, MetadataItem[]> = {
  categories: toItems(['Social Media Marketing', 'Paid Ads', 'SEO', 'Web Development', 'Branding']),
  tags: toItems([
    'Dubai', 'Social Media', 'Instagram', 'TikTok', 'LinkedIn', 'Google Ads', 'Meta Ads', 'PPC',
    'SEO', 'Local SEO', 'Google Business Profile',
  ]),
};

export function toSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function createMetadataItem(name: string): MetadataItem {
  const slug = toSlug(name) || crypto.randomUUID();
  return { id: slug, name, slug };
}

export const getMetadata = async (type: MetadataType): Promise<MetadataItem[]> =>
  (await readJson<MetadataItem[]>(`${type}.json`)) ?? DEFAULT_ITEMS[type];

export const saveMetadata = (type: MetadataType, items: MetadataItem[]): Promise<void> =>
  writeJson(`${type}.json`, items);

/** Adds names typed in the post editor that are not in the list yet. */
export const addMissingMetadata = async (type: MetadataType, names: string[]): Promise<void> => {
  const items = await getMetadata(type);
  const missingNames = names.filter((name) => !items.some((item) => item.name === name));
  if (missingNames.length === 0) return;
  await saveMetadata(type, [...items, ...missingNames.map(createMetadataItem)]);
};
