import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getStore } from '@netlify/blobs';

// The live site saves content in Netlify Blobs, because Netlify discards files a site writes.
// Everywhere else, content is saved in the git-ignored ".data" folder.
const isOnNetlify = () => Boolean(process.env.SITE_ID || process.env.NETLIFY_BLOBS_CONTEXT);

const getContentStore = () => getStore({ name: 'site-content', consistency: 'strong' });

const getLocalPath = (key: string) =>
  path.join(/* turbopackIgnore: true */ process.cwd(), '.data', ...key.split('/'));

const isMissingFile = (error: unknown) =>
  error instanceof Error && 'code' in error && error.code === 'ENOENT';

export const readContent = async (key: string): Promise<ArrayBuffer | null> => {
  if (isOnNetlify()) return getContentStore().get(key, { type: 'arrayBuffer' });

  try {
    return new Uint8Array(await readFile(getLocalPath(key))).buffer;
  } catch (error) {
    if (isMissingFile(error)) return null;
    throw error;
  }
};

export const writeContent = async (key: string, data: ArrayBuffer): Promise<void> => {
  if (isOnNetlify()) {
    await getContentStore().set(key, data);
    return;
  }

  // Write to a second file first, so a stopped server never leaves a half-written one
  const filePath = getLocalPath(key);
  const temporaryPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(temporaryPath, new Uint8Array(data));
  await rename(temporaryPath, filePath);
};

export const deleteContent = async (key: string): Promise<void> => {
  if (isOnNetlify()) {
    await getContentStore().delete(key);
    return;
  }
  await rm(getLocalPath(key), { force: true });
};

/** Returns null only when nothing was saved yet. A failed read throws, so it is never mistaken for "empty". */
export const readJson = async <T>(key: string): Promise<T | null> => {
  const data = await readContent(key);
  return data ? JSON.parse(new TextDecoder().decode(data)) : null;
};

export const writeJson = (key: string, value: unknown): Promise<void> =>
  writeContent(key, new Uint8Array(new TextEncoder().encode(JSON.stringify(value, null, 2))).buffer);
