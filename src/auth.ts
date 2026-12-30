import NextAuth, { type DefaultSession } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { loginSchema } from '@/lib/login-schema';

declare module 'next-auth' {
  interface User {
    role?: string;
  }
  interface Session {
    user: { id: string; role: string } & DefaultSession['user'];
  }
}

const ADMIN_ROLE = 'Admin';

// Compared against when the email is wrong, so response time does not reveal valid emails.
const DUMMY_HASH = bcrypt.hashSync('no-such-user', 12);

/** The single admin account, read from environment variables (see .env.example). */
const getAdminAccount = () => {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  // Base64, because Next.js expands the "$" characters of a raw bcrypt hash in .env files.
  const passwordHash = Buffer.from(process.env.ADMIN_PASSWORD_HASH_BASE64 ?? '', 'base64').toString('utf8');

  if (!email || !passwordHash.startsWith('$2')) {
    console.error('Admin login is not configured. Run: npm run admin:create');
    return null;
  }
  return { id: 'admin', email, passwordHash, name: process.env.ADMIN_NAME || 'Admin', role: ADMIN_ROLE };
};

export const isLoginConfigured = () => Boolean(process.env.AUTH_SECRET && getAdminAccount());

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true, // the site runs behind the hosting provider's proxy
  pages: { signIn: '/login' },
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 }, // 1 day
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const admin = getAdminAccount();
        const isEmailMatch = admin?.email === parsed.data.email;
        const isPasswordMatch = await bcrypt.compare(
          parsed.data.password,
          admin && isEmailMatch ? admin.passwordHash : DUMMY_HASH
        );
        if (!admin || !isEmailMatch || !isPasswordMatch) return null;

        return { id: admin.id, name: admin.name, email: admin.email, role: admin.role };
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) token.role = user.role;
      return token;
    },
    session: ({ session, token }) => {
      session.user.id = token.sub ?? '';
      session.user.role = typeof token.role === 'string' ? token.role : '';
      return session;
    },
  },
});

/** Checks the role, not just that a session exists: Auth.js can return a truthy error object. */
export const isAdminSession = (session: { user?: { role?: string } } | null | undefined) =>
  session?.user?.role === ADMIN_ROLE;
