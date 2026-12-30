import { redirect } from 'next/navigation';

// Kept so old bookmarks still work
export default function OldLoginPage() {
  redirect('/login');
}
