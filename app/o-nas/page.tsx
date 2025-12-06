import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero sekce s obrázkem */}
      <div className="relative h-[400px] bg-gradient-to-r from-red-900 to-red-800">
        <Image
          src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&q=80"
          alt="Wine cellar"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">O nás</h1>
            <p className="text-xl md:text-2xl">Vinotéka DIONYS - Tradice a kvalita v srdci Krumlova</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-none">
        <p className="text-gray-700 mb-6 text-lg leading-relaxed">
          Vítejte ve Vinotéce DIONYS v Českém Krumlově! Nacházíme se v malebné oblasti
          Tavírna, v blízkosti centra historického města.
        </p>

        <div className="grid md:grid-cols-2 gap-8 my-12">
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              Naše nabídka
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Nabízíme pečlivě vybraný sortiment kvalitních vín z různých vinařských oblastí:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-red-800 mr-2">🍷</span>
                <span>Moravská vína od předních moravských vinařů</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-800 mr-2">🌍</span>
                <span>Výběrová vína z Černé Hory</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-800 mr-2">🇮🇹</span>
                <span>Toskánská vína</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-800 mr-2">🍾</span>
                <span>Čepovaná vína</span>
              </li>
            </ul>
          </div>
          <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80"
              alt="Wine bottles"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-8 my-12">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Degustace a setkání
          </h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Pořádáme setkání a degustace s předními moravskými vinaři. Nabízíme také
            degustace na míru dle vašich přání. Rádi vám poradíme při výběru vína
            a pomůžeme objevit nové chutě.
          </p>
        </div>

        <div className="bg-red-800 text-white rounded-lg p-8 my-12 text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Speciální nabídka
          </h2>
          <p className="text-xl mb-2">
            <strong>10% sleva</strong> při nákupu a konzumaci nad 300 Kč
          </p>
          <p className="text-red-100">
            Včetně čepovaných vín
          </p>
        </div>

        <p className="text-gray-700 text-center text-lg my-12">
          Těšíme se na vaši návštěvu v historickém centru Českého Krumlova!
        </p>
        </div>
      </div>
    </div>
  );
}
