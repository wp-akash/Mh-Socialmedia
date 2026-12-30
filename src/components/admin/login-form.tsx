'use client';

import { useActionState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { loginAction } from '@/app/admin/actions/auth';

const inputClassName =
  'w-full px-4 py-3.5 border border-gray-200 rounded-lg focus:border-black outline-none transition-colors bg-white text-gray-800 placeholder:text-gray-400 text-sm';

export default function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, isPending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state?.error && (
        <p role="alert" className="p-3.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
          {state.error}
        </p>
      )}

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={state?.email}
          required
          className={inputClassName}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClassName}
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-3 bg-[#117C75] text-white pl-6 pr-2 py-2 rounded-full font-medium hover:bg-[#0e6860] transition-colors group w-fit border border-[#117C75] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isPending ? 'Signing in...' : 'Sign In'}
        <span className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-black group-hover:bg-[#0e6860] group-hover:text-white transition-colors">
          <ArrowUpRight size={18} />
        </span>
      </button>
    </form>
  );
}
