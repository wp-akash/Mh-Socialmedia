import type { Metadata } from 'next';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { auth, isAdminSession } from '@/auth';
import LoginForm from '@/components/admin/login-form';
import { getSafeCallbackUrl } from '@/lib/login-schema';

export const metadata: Metadata = {
  title: 'Login - MH Social Media',
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const callbackUrl = getSafeCallbackUrl((await searchParams).callbackUrl);
  if (isAdminSession(await auth())) redirect(callbackUrl);

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-10">
        <Image
          src="/mhsocialmedia-blacklogo.jpg"
          alt="MH Social Media"
          width={200}
          height={80}
          className="h-16 w-auto object-contain mb-8"
          priority
        />
        <h1 className="text-2xl font-medium tracking-tight text-gray-900">Sign in to Dashboard</h1>
        <p className="text-sm text-gray-500 mt-2 mb-8">Enter your details to manage your website.</p>
        <LoginForm callbackUrl={callbackUrl} />
      </div>
    </div>
  );
}
