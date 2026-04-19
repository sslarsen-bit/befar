'use client';

import { DEMO_CONTRACTOR_USER, DEMO_CONTRACTOR_PROFILE } from '@/lib/mock-data';

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Innstillinger</h1>
      <p className="text-gray-500 text-sm mb-6">
        Administrer profil, varsler og abonnement.
      </p>

      <div className="space-y-6">
        {/* Profile section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Profil</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Navn</label>
              <input
                type="text"
                defaultValue={DEMO_CONTRACTOR_USER.full_name}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">E-post</label>
              <input
                type="email"
                defaultValue={DEMO_CONTRACTOR_USER.email || ''}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Telefon</label>
              <input
                type="tel"
                defaultValue={DEMO_CONTRACTOR_USER.phone || ''}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Firmanavn</label>
              <input
                type="text"
                defaultValue={DEMO_CONTRACTOR_PROFILE.company_name}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Org.nummer</label>
              <input
                type="text"
                defaultValue={DEMO_CONTRACTOR_PROFILE.org_number || ''}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Nettside</label>
              <input
                type="url"
                defaultValue={DEMO_CONTRACTOR_PROFILE.website || ''}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="mt-4 bg-befar-600 text-white rounded-lg py-2 px-4 text-sm font-medium hover:bg-befar-700 transition">
            Lagre endringer
          </button>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Varsler</h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">E-postvarsler for nye befaringer</span>
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-befar-600 focus:ring-befar-500 h-4 w-4" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">SMS-varsler for nye befaringer</span>
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-befar-600 focus:ring-befar-500 h-4 w-4" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">Varsel når tilbud aksepteres</span>
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-befar-600 focus:ring-befar-500 h-4 w-4" />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">Ukentlig oppsummering på e-post</span>
              <input type="checkbox" className="rounded border-gray-300 text-befar-600 focus:ring-befar-500 h-4 w-4" />
            </label>
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Abonnement</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-xl p-5">
              <p className="text-sm font-medium text-gray-900">Starter</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">2 000 <span className="text-sm font-normal text-gray-500">kr/mnd</span></p>
              <p className="text-xs text-gray-500 mt-2">Opp til 20 saker/mnd, dashboard, AI-sammendrag</p>
              <button className="mt-4 w-full border border-befar-600 text-befar-600 rounded-lg py-2 text-sm font-medium hover:bg-befar-50 transition">
                Nåværende plan
              </button>
            </div>
            <div className="border-2 border-befar-500 rounded-xl p-5 relative">
              <span className="absolute -top-2.5 right-3 bg-befar-600 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                Anbefalt
              </span>
              <p className="text-sm font-medium text-gray-900">Pro</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">3 500 <span className="text-sm font-normal text-gray-500">kr/mnd</span></p>
              <p className="text-xs text-gray-500 mt-2">Ubegrenset saker, prioritetsvarsel, tilbudsmal, statistikk</p>
              <button className="mt-4 w-full bg-befar-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-befar-700 transition">
                Oppgrader
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
