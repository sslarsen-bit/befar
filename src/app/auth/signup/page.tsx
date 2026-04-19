'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SignupPage() {
  return (
    <Suspense>
      <SignupForm />
    </Suspense>
  );
}

function SignupForm() {
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get('role') === 'contractor' ? 'contractor' : 'customer';

  const [role, setRole] = useState<'customer' | 'contractor'>(defaultRole);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push(role === 'contractor' ? '/dashboard' : '/inspection/new');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="block text-center text-2xl font-bold text-befar-700 mb-8">
          Befar
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h1 className="text-lg font-semibold text-gray-900 mb-6">Opprett konto</h1>

          {/* Demo banner */}
          <div className="bg-befar-50 border border-befar-100 rounded-lg p-3 mb-5">
            <p className="text-xs text-befar-700 font-medium">Demo-modus</p>
            <p className="text-xs text-befar-600 mt-0.5">Fyll ut og trykk for å se appen i aksjon.</p>
          </div>

          {/* Role toggle */}
          <div className="flex rounded-lg bg-gray-100 p-1 mb-6">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`flex-1 text-sm py-2 rounded-md transition ${
                role === 'customer'
                  ? 'bg-white shadow-sm font-medium text-gray-900'
                  : 'text-gray-500'
              }`}
            >
              Jeg trenger håndverker
            </button>
            <button
              type="button"
              onClick={() => setRole('contractor')}
              className={`flex-1 text-sm py-2 rounded-md transition ${
                role === 'contractor'
                  ? 'bg-white shadow-sm font-medium text-gray-900'
                  : 'text-gray-500'
              }`}
            >
              Jeg er håndverker
            </button>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fullt navn</label>
              <input
                type="text"
                defaultValue={role === 'contractor' ? 'Torjus Underbekken' : ''}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>

            {role === 'contractor' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Firmanavn</label>
                <input
                  type="text"
                  defaultValue="Underbekken Rør AS"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-post</label>
              <input
                type="email"
                defaultValue={role === 'contractor' ? 'torjus@underbekken-ror.no' : ''}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                placeholder="din@epost.no"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passord</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                placeholder="Minst 6 tegn"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-befar-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-befar-700 transition disabled:opacity-50"
            >
              {loading ? 'Oppretter konto...' : 'Opprett konto'}
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-500 text-center">
            Har du allerede konto?{' '}
            <Link href="/auth/login" className="text-befar-600 hover:underline">
              Logg inn
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
