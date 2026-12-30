'use server';

import { AuthError } from 'next-auth';
import { auth, isAdminSession, isLoginConfigured, signIn, signOut } from '@/auth';
import { getSafeCallbackUrl, loginSchema } from '@/lib/login-schema';

export type LoginState = { error: string; email: string } | undefined;

export async function loginAction(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '');
  const parsed = loginSchema.safeParse({ email, password: formData.get('password') });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, email };
  }

  // Without this, Auth.js sends the visitor to a raw JSON error page
  if (!isLoginConfigured()) {
    return {
      error: 'Login is not set up yet. Run "npm run admin:create", then restart the site.',
      email,
    };
  }

  try {
    await signIn('credentials', {
      ...parsed.data,
      redirectTo: getSafeCallbackUrl(formData.get('callbackUrl')),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error:
          error.type === 'CredentialsSignin'
            ? 'Invalid email or password.'
            : 'Login is unavailable right now. Please try again later.',
        email,
      };
    }
    throw error; // a successful signIn redirects by throwing
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: '/login' });
}

export async function getCurrentUser() {
  const session = await auth();
  return isAdminSession(session) ? session!.user : null;
}
