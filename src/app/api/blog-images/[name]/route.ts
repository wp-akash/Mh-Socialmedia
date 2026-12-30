import { readBlogImage } from '@/lib/blog-images';

interface RouteContext {
  params: Promise<{ name: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { name } = await params;
  const image = await readBlogImage(name);
  if (!image) return new Response('Not found', { status: 404 });

  return new Response(image.data, {
    headers: {
      'Content-Type': image.contentType,
      // Every upload gets a new name, so a saved copy never goes out of date
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
