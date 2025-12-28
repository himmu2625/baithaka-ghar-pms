import { redirect } from 'next/navigation';

/**
 * Root page - redirects to login
 * Users should start at /login and then access their property dashboard
 */
export default function Home() {
  redirect('/login');
}
