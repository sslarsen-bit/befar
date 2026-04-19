'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import type { JobType } from '@/types/database';
import { DEMO_QUESTIONS } from '@/lib/mock-data';

type Step = 'type' | 'details' | 'scan' | 'questions' | 'photos' | 'review' | 'done';

interface UploadedPhoto {
  id: string;
  category: string;
  preview: string;
  file: File;
}

const JOB_TYPES: { value: JobType; label: string; icon: string; desc: string }[] = [
  { value: 'bad', label: 'Bad', icon: '🚿', desc: 'Renovering, reparasjon eller nytt bad' },
  { value: 'kjokken', label: 'Kjøkken', icon: '🍳', desc: 'Nytt kjøkken, rørarbeid eller oppgradering' },
  { value: 'elektrisk', label: 'Elektriker', icon: '⚡', desc: 'El-arbeid, sikringsskap, belysning' },
  { value: 'maling', label: 'Maling', icon: '🎨', desc: 'Innvendig eller utvendig maling' },
  { value: 'gulv', label: 'Gulv', icon: '🪵', desc: 'Nytt gulv, sliping eller reparasjon' },
  { value: 'tak', label: 'Tak', icon: '🏠', desc: 'Takarbeid, lekkasje eller vedlikehold' },
  { value: 'annet', label: 'Annet', icon: '🔧', desc: 'Andre typer håndverkerarbeid' },
];

export default function NewInspectionPage() {
  const [step, setStep] = useState<Step>('type');
  const [jobType, setJobType] = useState<JobType | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState({ street: '', zip: '', city: '' });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [roomDims, setRoomDims] = useState({ width: '', length: '', height: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activePhotoCategory, setActivePhotoCategory] = useState('');

  const questions = jobType ? DEMO_QUESTIONS.filter((q) => q.job_type === jobType) : [];

  const steps: { id: Step; label: string }[] = [
    { id: 'type', label: 'Jobbtype' },
    { id: 'details', label: 'Detaljer' },
    { id: 'scan', label: 'Romskanning' },
    { id: 'questions', label: 'Spørsmål' },
    { id: 'photos', label: 'Bilder' },
    { id: 'review', label: 'Send inn' },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === step);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-befar-700">
            Befar
          </Link>
          <span className="text-sm text-gray-500">Digital befaring</span>
        </div>
      </header>

      {/* Progress */}
      {step !== 'done' && (
        <div className="max-w-2xl mx-auto px-6 pt-6">
          <div className="flex items-center gap-1">
            {steps.map((s, i) => (
              <div
                key={s.id}
                className={`h-1.5 flex-1 rounded-full transition ${
                  i <= currentStepIndex ? 'bg-befar-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Steg {currentStepIndex + 1} av {steps.length}: {steps[currentStepIndex]?.label}
          </p>
        </div>
      )}

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Step 1: Job Type */}
        {step === 'type' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Hva slags jobb trenger du hjelp med?
            </h1>
            <p className="text-gray-500 mb-6">
              Velg den kategorien som passer best. Vi tilpasser spørsmålene etterpå.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {JOB_TYPES.map((jt) => (
                <button
                  key={jt.value}
                  onClick={() => {
                    setJobType(jt.value);
                    setStep('details');
                  }}
                  className="text-left bg-white rounded-xl border border-gray-200 p-5 hover:border-befar-300 hover:shadow-sm transition"
                >
                  <span className="text-2xl">{jt.icon}</span>
                  <h3 className="font-medium text-gray-900 mt-2">{jt.label}</h3>
                  <p className="text-xs text-gray-500 mt-1">{jt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 'details' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Fortell oss litt om prosjektet
            </h1>
            <p className="text-gray-500 mb-6">
              En kort beskrivelse hjelper håndverkeren å forstå hva du trenger.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Kort tittel
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="F.eks. Totalrenovering bad"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Beskriv hva du trenger (valgfritt)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="F.eks. Badet er fra 1998 og trenger totalrenovering..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse
                </label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  placeholder="Gateadresse"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent mb-2"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={address.zip}
                    onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                    placeholder="Postnr."
                    className="w-24 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    placeholder="Sted"
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep('type')} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-800">
                Tilbake
              </button>
              <button
                onClick={() => setStep('scan')}
                className="flex-1 bg-befar-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-befar-700 transition"
              >
                Neste
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Room Measurements */}
        {step === 'scan' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Rommets mål
            </h1>
            <p className="text-gray-500 mb-6">
              Mål rommet med meterstokk eller lasermåler. Trenger ikke være perfekt – omtrentlige mål er nok.
            </p>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bredde (cm)</label>
                  <input
                    type="number"
                    value={roomDims.width}
                    onChange={(e) => setRoomDims({ ...roomDims, width: e.target.value })}
                    placeholder="F.eks. 220"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lengde (cm)</label>
                  <input
                    type="number"
                    value={roomDims.length}
                    onChange={(e) => setRoomDims({ ...roomDims, length: e.target.value })}
                    placeholder="F.eks. 280"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Takhøyde (cm)</label>
                  <input
                    type="number"
                    value={roomDims.height}
                    onChange={(e) => setRoomDims({ ...roomDims, height: e.target.value })}
                    placeholder="F.eks. 240"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent"
                  />
                </div>
              </div>
              {roomDims.width && roomDims.length && (
                <div className="bg-befar-50 rounded-lg p-4">
                  <p className="text-sm text-befar-700 font-medium">
                    Areal: {((Number(roomDims.width) * Number(roomDims.length)) / 10000).toFixed(1)} m²
                    {roomDims.height && ` · Takhøyde: ${(Number(roomDims.height) / 100).toFixed(1)} m`}
                  </p>
                </div>
              )}
              <p className="text-xs text-gray-400 mt-4">
                I fremtiden kan du skanne rommet automatisk med LiDAR (iPhone 12 Pro+).
              </p>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep('details')} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-800">
                Tilbake
              </button>
              <button
                onClick={() => setStep('questions')}
                className="flex-1 bg-befar-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-befar-700 transition"
              >
                Neste
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Questions */}
        {step === 'questions' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Noen spørsmål om rommet
            </h1>
            <p className="text-gray-500 mb-6">
              Svar så godt du kan. &quot;Vet ikke&quot; er helt ok – håndverkeren ser det.
            </p>
            <div className="space-y-5">
              {questions.map((q) => (
                <div key={q.id} className="bg-white rounded-xl border border-gray-200 p-5">
                  <p className="text-sm font-medium text-gray-900 mb-3">{q.question_text}</p>
                  {q.input_type === 'text' ? (
                    <textarea
                      value={answers[q.id] || ''}
                      onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                      rows={2}
                      placeholder="Skriv her..."
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-befar-500 focus:border-transparent resize-none"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {(q.options || []).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                          className={`px-3 py-1.5 rounded-lg text-sm border transition ${
                            answers[q.id] === opt
                              ? 'border-befar-500 bg-befar-50 text-befar-700 font-medium'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep('scan')} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-800">
                Tilbake
              </button>
              <button
                onClick={() => setStep('photos')}
                className="flex-1 bg-befar-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-befar-700 transition"
              >
                Neste
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Photos */}
        {step === 'photos' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Ta bilder av rommet
            </h1>
            <p className="text-gray-500 mb-6">
              Last opp bilder for hver kategori. Jo bedre bilder, jo mer presist tilbud.
            </p>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file && activePhotoCategory) {
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    setPhotos((prev) => [
                      ...prev,
                      {
                        id: `photo-${Date.now()}`,
                        category: activePhotoCategory,
                        preview: ev.target?.result as string,
                        file,
                      },
                    ]);
                  };
                  reader.readAsDataURL(file);
                }
                e.target.value = '';
              }}
            />

            <div className="space-y-3">
              {[
                { key: 'ror_under_vask', icon: '🔧', title: 'Rør under vasken', desc: 'Åpne skapdøren og fotografer rørene' },
                { key: 'sikringsskap', icon: '⚡', title: 'Sikringsskapet', desc: 'Ta bilde av sikringene i åpent skap' },
                { key: 'sluk', icon: '🕳️', title: 'Sluk og gulvovergang', desc: 'Fotografer sluket og overgangen til gulvet' },
                { key: 'fliser', icon: '🧱', title: 'Fliser og overflater', desc: 'Ta nærbilder av fliser, fuger og overflater' },
                { key: 'oversikt', icon: '📸', title: 'Oversiktsbilde', desc: 'Ta et bilde som viser hele rommet' },
              ].map((cat) => {
                const catPhotos = photos.filter((p) => p.category === cat.key);
                const hasPhoto = catPhotos.length > 0;

                return (
                  <div
                    key={cat.key}
                    className={`bg-white rounded-xl border p-4 transition ${
                      hasPhoto ? 'border-green-200' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{cat.icon}</span>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900">{cat.title}</h3>
                        <p className="text-xs text-gray-500">{cat.desc}</p>
                      </div>
                      <button
                        onClick={() => {
                          setActivePhotoCategory(cat.key);
                          fileInputRef.current?.click();
                        }}
                        className={`text-sm px-3 py-1.5 rounded-lg transition ${
                          hasPhoto
                            ? 'border border-green-300 text-green-700 hover:bg-green-50'
                            : 'bg-befar-600 text-white hover:bg-befar-700'
                        }`}
                      >
                        {hasPhoto ? '+ Legg til' : 'Last opp'}
                      </button>
                    </div>

                    {/* Preview uploaded photos */}
                    {catPhotos.length > 0 && (
                      <div className="flex gap-2 mt-3 overflow-x-auto">
                        {catPhotos.map((photo) => (
                          <div key={photo.id} className="relative shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo.preview}
                              alt={cat.title}
                              className="w-20 h-20 rounded-lg object-cover border border-gray-200"
                            />
                            <button
                              onClick={() => setPhotos((prev) => prev.filter((p) => p.id !== photo.id))}
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
                            >
                              x
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-gray-400 mt-4 text-center">
              {photos.length} bilde{photos.length !== 1 ? 'r' : ''} lastet opp
            </p>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep('questions')} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-800">
                Tilbake
              </button>
              <button
                onClick={() => setStep('review')}
                className="flex-1 bg-befar-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-befar-700 transition"
              >
                Neste
              </button>
            </div>
          </div>
        )}

        {/* Step 6: Review */}
        {step === 'review' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Alt klart – send inn!
            </h1>
            <p className="text-gray-500 mb-6">
              Se gjennom sammendraget nedenfor. AI-en analyserer dataene og sender resultatet til håndverkeren.
            </p>
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-1">Jobbtype</p>
                <p className="text-sm font-medium text-gray-900">
                  {JOB_TYPES.find((j) => j.value === jobType)?.label || 'Ukjent'}
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-1">Prosjekt</p>
                <p className="text-sm font-medium text-gray-900">{title || 'Ikke angitt'}</p>
                {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-1">Rommål</p>
                {roomDims.width && roomDims.length ? (
                  <p className="text-sm text-gray-900">
                    {(Number(roomDims.width) / 100).toFixed(1)} m × {(Number(roomDims.length) / 100).toFixed(1)} m ({((Number(roomDims.width) * Number(roomDims.length)) / 10000).toFixed(1)} m²)
                    {roomDims.height && ` · Takhøyde ${(Number(roomDims.height) / 100).toFixed(1)} m`}
                  </p>
                ) : (
                  <p className="text-sm text-gray-400">Ikke angitt</p>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-1">Spørsmål besvart</p>
                <p className="text-sm text-gray-900">{Object.keys(answers).length} av {questions.length}</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-1">Bilder</p>
                <p className="text-sm text-gray-900">{photos.length} bilde{photos.length !== 1 ? 'r' : ''} lastet opp</p>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep('photos')} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-800">
                Tilbake
              </button>
              <button
                onClick={() => setStep('done')}
                className="flex-1 bg-befar-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-befar-700 transition"
              >
                Send inn befaring
              </button>
            </div>
          </div>
        )}

        {/* Done */}
        {step === 'done' && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Befaringen er sendt!</h1>
            <p className="text-gray-500 mb-2 max-w-md mx-auto">
              AI-en vår analyserer nå bildene, svarene og romskannigen. Håndverkeren mottar et ferdig sammendrag innen kort tid.
            </p>
            <p className="text-sm text-gray-400 mb-8">
              Du får varsel på e-post når tilbudet er klart.
            </p>
            <div className="flex gap-3 justify-center">
              <Link
                href="/dashboard"
                className="bg-befar-600 text-white rounded-lg py-2.5 px-6 text-sm font-medium hover:bg-befar-700 transition"
              >
                Gå til mine prosjekter
              </Link>
              <Link
                href="/"
                className="border border-gray-300 text-gray-700 rounded-lg py-2.5 px-6 text-sm font-medium hover:border-gray-400 transition"
              >
                Tilbake til forsiden
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
