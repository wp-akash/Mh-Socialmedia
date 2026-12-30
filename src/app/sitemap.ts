import { MetadataRoute } from 'next';
import { getAllBlogPosts } from '@/app/admin/actions/blog';
import { SITE_URL } from '@/lib/site';

// Build it on each request, so new blog posts are listed right away
export const dynamic = 'force-dynamic';

const PAGES = [
  '',
  '/about',
  '/services',
  '/services/social-media-marketing',
  '/services/meta-ads',
  '/services/google-ads',
  '/services/paid-ads',
  '/services/seo',
  '/services/branding-and-design',
  '/services/web-development',
  '/our-work',
  '/client',
  '/blog',
  '/contact',
  '/privacy-policy',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllBlogPosts();
  return [
    ...PAGES.map((page) => ({ url: `${SITE_URL}${page}` })),
    ...posts.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.updatedAt })),
  ];
}
