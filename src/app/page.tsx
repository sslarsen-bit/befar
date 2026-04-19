import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <span className="text-2xl font-bold text-befar-700">Befar</span>
        <div className="flex gap-4">
          <Link
            href="/auth/login"
            className="text-sm text-gray-600 hover:text-gray-900 py-2 px-4"
          >
            Logg inn
          </Link>
          <Link
            href="/auth/signup"
            className="text-sm bg-befar-600 text-white rounded-lg py-2 px-4 hover:bg-befar-700 transition"
          >
            Kom i gang
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Slutt å kjøre på befaringer
          <br />
          som ikke blir til jobb
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          La kunden gjennomføre en digital befaring hjemmefra – med romskanning,
          guidede bilder og smarte spørsmål. Du får et ferdig AI-analysert
          sammendrag klart til tilbud.
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <Link
            href="/auth/signup?role=contractor"
            className="bg-befar-600 text-white rounded-lg py-3 px-8 text-base font-medium hover:bg-befar-700 transition"
          >
            Prøv gratis som håndverker
          </Link>
          <Link
            href="/auth/signup?role=customer"
            className="border border-gray-300 text-gray-700 rounded-lg py-3 px-8 text-base font-medium hover:border-gray-400 transition"
          >
            Jeg trenger håndverker
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Slik fungerer det
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Kunden scanner rommet',
              desc: 'Med mobilen – LiDAR eller vanlig kamera. Automatisk plantegning med mål.',
            },
            {
              step: '2',
              title: 'Svarer på smarte spørsmål',
              desc: 'Tilpasset jobbtype. Ingen fagkunnskap nødvendig. 6–10 enkle spørsmål.',
            },
            {
              step: '3',
              title: 'Du får et ferdig sammendrag',
              desc: 'AI analyserer bilder, svar og mål. Du sender tilbud rett fra dashboardet.',
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-befar-100 text-befar-700 font-bold text-lg flex items-center justify-center mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Hva du sparer med Befar
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: '3–6 timer per uke',
                desc: 'Slipper unødvendige kjøreturer og manuelle tilbud.',
              },
              {
                title: 'Flere aksepterte tilbud',
                desc: 'Raskere respons = høyere tilbudsrate. Kunden får pris samme dag.',
              },
              {
                title: 'Profesjonelle tilbud',
                desc: 'Sendes som nettside med digital aksept. Kunden trykker "Aksepter".',
              },
              {
                title: 'Full oversikt',
                desc: 'Dashboard med alle saker, meldinger og statistikk på ett sted.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Klar til å spare tid?
        </h2>
        <p className="text-gray-600 mb-8">
          Start gratis. Ingen binding. Prøv med din første kunde i dag.
        </p>
        <Link
          href="/auth/signup?role=contractor"
          className="bg-befar-600 text-white rounded-lg py-3 px-8 text-base font-medium hover:bg-befar-700 transition"
        >
          Kom i gang gratis
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-sm text-gray-500">
          <span>Befar AS &copy; {new Date().getFullYear()}</span>
          <div className="flex gap-6">
            <Link href="/personvern" className="hover:text-gray-700">
              Personvern
            </Link>
            <Link href="/vilkar" className="hover:text-gray-700">
              Vilkår
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
