'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Demo mode: go straight to dashboard
    await new Promise((r) => setTimeout(r, 800));
    router.push('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="block text-center text-2xl font-bold text-befar-700 mb-8">
          Befar
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h1 className="text-lg font-semibold text-gray-900 mb-6">Logg inn</h1>

          {/* Demo banner */}
          <div className="bg-befar-50 border border-befar-100 rounded-lg p-3 mb-5">
            <p className="text-xs text-befar-700 font-medium">Demo-modus</p>
            <p className="text-xs text-befar-600 mt-0.5">Trykk &quot;Logg inn&quot; for å gå rett til dashboardet.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                E-post
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                placeholder="torjus@underbekken-ror.no"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Passord
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-befar-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-befar-700 transition disabled:opacity-50"
            >
              {loading ? 'Logger inn...' : 'Logg inn'}
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-500 text-center">
            Har du ikke konto?{' '}
            <Link href="/auth/signup" className="text-befar-600 hover:underline">
              Registrer deg
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
