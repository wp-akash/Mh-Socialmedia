import { deleteContent, readContent, writeContent } from '@/lib/content-storage';

const IMAGE_URL_PREFIX = '/api/blog-images/';
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const DATA_URL_PATTERN = /^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)$/;
const IMAGE_NAME_PATTERN = /^[0-9a-f-]{36}\.(png|jpeg|webp|gif)$/;

const getStorageKey = (name: string) => `images/${name}`;

/** Saves a picture uploaded in the editor and returns the address it is served from. */
export const saveBlogImage = async (dataUrl: string): Promise<string> => {
  const match = DATA_URL_PATTERN.exec(dataUrl);
  if (!match) throw new Error('Use a JPG, PNG, WebP or GIF picture.');

  const [, extension, base64] = match;
  const bytes = new Uint8Array(Buffer.from(base64, 'base64'));
  if (bytes.byteLength > MAX_IMAGE_BYTES) throw new Error('The picture is too large. Use one under 4 MB.');

  const name = `${crypto.randomUUID()}.${extension}`;
  await writeContent(getStorageKey(name), bytes.buffer);
  return `${IMAGE_URL_PREFIX}${name}`;
};

export const readBlogImage = async (name: string) => {
  const match = IMAGE_NAME_PATTERN.exec(name);
  if (!match) return null;
  const data = await readContent(getStorageKey(name));
  return data ? { data, contentType: `image/${match[1]}` } : null;
};

export const isUploadedImage = (url: string | null): url is string =>
  url !== null && url.startsWith(IMAGE_URL_PREFIX) && IMAGE_NAME_PATTERN.test(url.slice(IMAGE_URL_PREFIX.length));

export const deleteBlogImage = (url: string): Promise<void> =>
  deleteContent(getStorageKey(url.slice(IMAGE_URL_PREFIX.length)));
