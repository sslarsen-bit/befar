import { redirect } from 'next/navigation';

export async function POST() {
  // Demo mode: just redirect to home
  redirect('/');
}
