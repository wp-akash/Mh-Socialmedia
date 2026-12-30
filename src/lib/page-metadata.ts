import type { Metadata } from 'next';

const SITE_NAME = 'MH Social Media';

interface PageDetails {
  title: string;
  description: string;
  path: string;
}

/** The title, description and address that Google and social networks show for a page. */
export const createPageMetadata = ({ title, description, path }: PageDetails): Metadata => ({
  title: `${title} | ${SITE_NAME}`,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'website' },
});
