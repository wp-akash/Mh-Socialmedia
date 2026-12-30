'use server';

import { z } from 'zod';
import { deleteBlogImage, isUploadedImage, saveBlogImage } from '@/lib/blog-images';
import { getAllPosts, getPublishedPosts, saveAllPosts, type BlogPost } from '@/lib/blog-store';
import { addMissingMetadata, toSlug } from '@/lib/metadata-store';
import { requireAdmin } from '@/lib/require-admin';
import { revalidatePath } from 'next/cache';

const AUTHOR = 'MH Social Media';

// Pages under /blog with their own folder; a post with the same address would never open
const RESERVED_SLUGS = ['erp-or-pos', 'what-is-erp', 'what-is-the-advantage-of-erp', 'why-should-you-invest-in-erp-software'];

const nameListSchema = z
  .array(z.string().trim().max(80))
  .transform((names) => [...new Set(names.filter(Boolean))]);

const blogFormSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, 'Post title is required.').max(200, 'The title is too long.'),
  slug: z
    .string()
    .transform(toSlug)
    .refine(Boolean, 'Add a slug in English letters, for example my-first-post.')
    .refine((slug) => !RESERVED_SLUGS.includes(slug), 'That slug is used by another page. Choose a different one.'),
  content: z.string(),
  seoTitle: z.string().trim(),
  seoDescription: z.string().trim(),
  categories: nameListSchema,
  tags: nameListSchema,
  featuredImage: z.string().nullable(),
  status: z.enum(['Draft', 'Published']),
  createdAt: z.string().datetime('Choose a valid date.').optional(),
  faqs: z
    .array(z.object({ question: z.string().trim(), answer: z.string().trim() }))
    .transform((faqs) => faqs.filter((faq) => faq.question && faq.answer))
    .optional(),
  readTime: z.number().int().min(1).max(120).optional().catch(undefined),
});

export type BlogFormData = z.input<typeof blogFormSchema>;

export interface ActionResult {
  success: boolean;
  message: string;
  post?: BlogPost;
}

const toFailure = (error: unknown, fallback: string): ActionResult => {
  console.error(fallback, error);
  return { success: false, message: error instanceof Error ? error.message : fallback };
};

const refreshBlogPages = () => {
  revalidatePath('/admin', 'layout');
  revalidatePath('/blog', 'layout');
};

// Cloned posts share one picture, so remove it only when no post uses it
const deleteImageIfUnused = async (image: string | null, posts: BlogPost[]) => {
  if (!isUploadedImage(image) || posts.some((post) => post.featuredImage === image)) return;
  await deleteBlogImage(image).catch((error) => console.error('Could not delete an old blog image:', error));
};

export async function saveBlogPost(data: BlogFormData): Promise<ActionResult> {
  await requireAdmin();
  const form = blogFormSchema.safeParse(data);
  if (!form.success) return { success: false, message: form.error.issues[0].message };

  try {
    const { id, createdAt, featuredImage, ...fields } = form.data;
    const posts = await getAllPosts();
    const existingPost = posts.find((post) => post.id === id);
    if (id && !existingPost) return { success: false, message: 'This post no longer exists.' };
    if (posts.some((post) => post.slug === fields.slug && post.id !== id)) {
      return { success: false, message: 'Another post already uses this slug. Choose a different one.' };
    }

    const now = new Date().toISOString();
    const post: BlogPost = {
      ...fields,
      id: existingPost?.id ?? crypto.randomUUID(),
      author: existingPost?.author ?? AUTHOR,
      featuredImage: featuredImage?.startsWith('data:') ? await saveBlogImage(featuredImage) : featuredImage,
      createdAt: createdAt ?? existingPost?.createdAt ?? now,
      updatedAt: now,
    };
    const updatedPosts = existingPost
      ? posts.map((current) => (current.id === post.id ? post : current))
      : [post, ...posts];

    await saveAllPosts(updatedPosts);
    await addMissingMetadata('categories', post.categories);
    await addMissingMetadata('tags', post.tags);
    if (existingPost) await deleteImageIfUnused(existingPost.featuredImage, updatedPosts);
    refreshBlogPages();

    return {
      success: true,
      message: post.status === 'Published' ? 'Post published successfully!' : 'Draft saved successfully!',
      post,
    };
  } catch (error) {
    return toFailure(error, 'An error occurred while saving the post.');
  }
}

export async function deleteBlogPost(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const posts = await getAllPosts();
    const deletedPost = posts.find((post) => post.id === id);
    if (!deletedPost) return { success: false, message: 'This post no longer exists.' };

    const remainingPosts = posts.filter((post) => post.id !== id);
    await saveAllPosts(remainingPosts);
    await deleteImageIfUnused(deletedPost.featuredImage, remainingPosts);
    refreshBlogPages();
    return { success: true, message: 'Post deleted successfully.' };
  } catch (error) {
    return toFailure(error, 'An error occurred while deleting the post.');
  }
}

/** Public: used by the blog pages, so it must never return drafts. */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    return await getPublishedPosts();
  } catch (error) {
    console.error('Get all posts error:', error);
    return [];
  }
}

export async function cloneBlogPost(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const posts = await getAllPosts();
    const original = posts.find((post) => post.id === id);
    if (!original) return { success: false, message: 'Original post not found.' };

    let slug = `${original.slug}-copy`;
    for (let copy = 2; posts.some((post) => post.slug === slug); copy++) {
      slug = `${original.slug}-copy-${copy}`;
    }

    const now = new Date().toISOString();
    const post: BlogPost = {
      ...original,
      id: crypto.randomUUID(),
      title: `${original.title} (Copy)`,
      slug,
      status: 'Draft',
      createdAt: now,
      updatedAt: now,
    };
    await saveAllPosts([post, ...posts]);
    refreshBlogPages();
    return { success: true, message: 'Post cloned successfully as Draft.', post };
  } catch (error) {
    return toFailure(error, 'An error occurred while cloning the post.');
  }
}

export async function reorderBlogPosts(): Promise<ActionResult> {
  await requireAdmin();
  return { success: false, message: 'Posts are ordered by date. To move a post, change its date.' };
}
