import { readJson, writeJson } from '@/lib/content-storage';
import { SITE_POSTS } from '@/lib/site-posts';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  categories: string[];
  tags: string[];
  featuredImage: string | null;
  status: 'Draft' | 'Published';
  author: string;
  createdAt: string;
  updatedAt: string;
  faqs?: FAQItem[];
  readTime?: number;
}

const POSTS_KEY = 'posts.json';

const byNewest = (a: BlogPost, b: BlogPost) => Date.parse(b.createdAt) - Date.parse(a.createdAt);

/** All posts, drafts included, newest first. Admin only: visitors must get getPublishedPosts. */
export const getAllPosts = async (): Promise<BlogPost[]> => {
  const posts = (await readJson<BlogPost[]>(POSTS_KEY)) ?? SITE_POSTS;
  return [...posts].sort(byNewest);
};

export const getPostById = async (id: string): Promise<BlogPost | undefined> =>
  (await getAllPosts()).find((post) => post.id === id);

export const getPublishedPosts = async (): Promise<BlogPost[]> =>
  (await getAllPosts()).filter((post) => post.status === 'Published');

export const saveAllPosts = (posts: BlogPost[]): Promise<void> => writeJson(POSTS_KEY, posts);
