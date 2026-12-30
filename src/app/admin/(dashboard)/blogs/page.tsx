import { getAllPosts } from '@/lib/blog-store';
import { getMetadata } from '@/lib/metadata-store';
import { BlogsClientPage } from '@/components/admin/blogs-client-page';

export const metadata = {
  title: 'All Blog Posts | Admin Portal',
};

export default async function AllBlogsPage() {
  const [posts, categories] = await Promise.all([getAllPosts(), getMetadata('categories')]);

  return (
    <BlogsClientPage 
      initialPosts={posts} 
      availableCategories={categories} 
    />
  );
}
