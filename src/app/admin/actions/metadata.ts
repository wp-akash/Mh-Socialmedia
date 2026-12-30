'use server';

import { getAllPosts, saveAllPosts } from '@/lib/blog-store';
import { createMetadataItem, getMetadata, saveMetadata, toSlug, type MetadataType } from '@/lib/metadata-store';
import { requireAdmin } from '@/lib/require-admin';
import { revalidatePath } from 'next/cache';

export interface MetadataActionData {
  id?: string;
  name: string;
  slug: string;
}

export interface MetadataActionResult {
  success: boolean;
  message: string;
}

type MetadataAction = 'add' | 'edit' | 'delete';

const LABELS: Record<MetadataType, string> = { categories: 'Category', tags: 'Tag' };
const DONE: Record<MetadataAction, string> = { add: 'added', edit: 'updated', delete: 'deleted' };

// Posts store names, so a rename or delete has to reach them too
const replaceNameInPosts = async (type: MetadataType, oldName: string, newName: string | null) => {
  const posts = await getAllPosts();
  if (!posts.some((post) => post[type].includes(oldName))) return;
  await saveAllPosts(
    posts.map((post) => ({
      ...post,
      [type]: post[type].flatMap((name) => (name === oldName ? (newName ?? []) : name)),
    })),
  );
};

const manageMetadata = async (
  type: MetadataType,
  action: MetadataAction,
  data: MetadataActionData,
): Promise<MetadataActionResult> => {
  const label = LABELS[type];
  try {
    const items = await getMetadata(type);
    const current = items.find((item) => item.id === data.id);
    if (action !== 'add' && !current) return { success: false, message: `This ${label.toLowerCase()} no longer exists.` };

    const name = data.name.trim();
    const slug = toSlug(data.slug);
    if (action !== 'delete') {
      if (!name || !slug) return { success: false, message: 'Name and slug are required. Use English letters in the slug.' };
      const isTaken = items.some((item) => item !== current && (item.name === name || item.slug === slug));
      if (isTaken) return { success: false, message: `That ${label.toLowerCase()} already exists.` };
    }

    if (!current) {
      await saveMetadata(type, [...items, { ...createMetadataItem(name), id: crypto.randomUUID(), slug }]);
    } else if (action === 'edit') {
      if (current.name !== name) await replaceNameInPosts(type, current.name, name);
      await saveMetadata(type, items.map((item) => (item === current ? { ...item, name, slug } : item)));
    } else {
      await replaceNameInPosts(type, current.name, null);
      await saveMetadata(type, items.filter((item) => item !== current));
    }

    revalidatePath('/admin', 'layout');
    revalidatePath('/blog', 'layout');
    return { success: true, message: `${label} ${DONE[action]} successfully.` };
  } catch (error) {
    console.error(`Could not ${action} a ${label.toLowerCase()}:`, error);
    return { success: false, message: 'Something went wrong and nothing was saved. Please try again.' };
  }
};

export async function manageCategory(action: MetadataAction, data: MetadataActionData): Promise<MetadataActionResult> {
  await requireAdmin();
  return manageMetadata('categories', action, data);
}

export async function manageTag(action: MetadataAction, data: MetadataActionData): Promise<MetadataActionResult> {
  await requireAdmin();
  return manageMetadata('tags', action, data);
}
