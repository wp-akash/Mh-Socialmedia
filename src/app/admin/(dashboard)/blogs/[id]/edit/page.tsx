import { BlogEditor } from '@/components/admin/blog-editor';
import { getPostById } from '@/lib/blog-store';
import { getMetadata } from '@/lib/metadata-store';
import { notFound } from 'next/navigation';

interface EditBlogPostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditBlogPostPageProps) {
  const { id } = await params;
  const post = await getPostById(id);
  return { title: post ? `Edit: ${post.title} | Admin Portal` : 'Edit Post | Admin Portal' };
}

export default async function EditBlogPostPage({ params }: EditBlogPostPageProps) {
  const { id } = await params;
  const post = await getPostById(id);
  
  if (!post) notFound();

  const categories = await getMetadata('categories');
  const tags = await getMetadata('tags');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Blog Post</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">
          Modify the blog post content, customize meta details, and save your changes.
        </p>
      </div>
      <BlogEditor initialData={post} availableCategories={categories} availableTags={tags} />
    </div>
  );
}
