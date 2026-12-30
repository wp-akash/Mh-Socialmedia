import { auth, isAdminSession } from '@/auth';

/**
 * Call first in every admin Server Action. Actions are public endpoints, so
 * protecting the pages alone is not enough.
 */
export const requireAdmin = async () => {
  const session = await auth();
  if (!isAdminSession(session)) throw new Error('401 Unauthorized');
};
